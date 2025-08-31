import { GoogleGenAI } from "@google/genai";
import ImageKit from "imagekit";
import { CharacterImage } from "@/types";

export interface ImageGenerationOptions {
  prompt: string;
  characterImages: CharacterImage[];
}

export interface ImageGenerationResult {
  imageUrl: string;
  success: boolean;
  error?: string;
}

async function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function retryWithBackoff<T>(
  operation: () => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 1000
): Promise<T> {
  let lastError: Error;
  
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error as Error;
      
      if (attempt === maxRetries) {
        throw lastError;
      }
      
      if (lastError.message.includes('503') || lastError.message.includes('UNAVAILABLE') || lastError.message.includes('Deadline expired')) {
        const delayTime = baseDelay * Math.pow(2, attempt);
        console.log(`Attempt ${attempt + 1} failed, retrying in ${delayTime}ms...`);
        await delay(delayTime);
      } else {
        throw lastError;
      }
    }
  }
  
  throw lastError!;
}

export async function generateThumbnailImage(
  options: ImageGenerationOptions
): Promise<ImageGenerationResult> {
  try {
    if (!process.env.GOOGLE_AI_API_KEY) {
      throw new Error("Google AI API key not configured");
    }

    if (!process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_PRIVATE_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
      throw new Error("ImageKit credentials not configured");
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GOOGLE_AI_API_KEY,
    });

    const imagekit = new ImageKit({
      publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
      privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
      urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
    });

    const promptParts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
      {
        text: options.prompt,
      },
    ];

    for (const characterImage of options.characterImages) {
      try {
        const response = await fetch(characterImage.url);
        const buffer = await response.arrayBuffer();
        const base64Image = Buffer.from(buffer).toString("base64");
        
        promptParts.push({
          inlineData: {
            mimeType: "image/png",
            data: base64Image,
          },
        });
      } catch (error) {
        console.error(`Failed to process character image: ${characterImage.url}`, error);
      }
    }

    const response = await retryWithBackoff(
      () => ai.models.generateContent({
        model: "gemini-2.5-flash-image-preview",
        contents: promptParts,
      }),
    );

    if (!response.candidates || response.candidates.length === 0 || !response.candidates[0]?.content?.parts) {
      throw new Error("No candidates returned from AI model");
    }

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData?.data) {
        const imageData = part.inlineData.data;
        const buffer = Buffer.from(imageData, "base64");

        try {
          const uploadResponse = await imagekit.upload({
            file: buffer,
            fileName: `thumbnail-${Date.now()}.png`,
            folder: "/thumbnails/",
          });

          return {
            imageUrl: uploadResponse.url,
            success: true,
          };
        } catch (uploadError) {
          console.error("Error uploading to ImageKit:", uploadError);
          
          const dataUrl = `data:image/png;base64,${imageData}`;
          return {
            imageUrl: dataUrl,
            success: true,
          };
        }
      }
    }

    throw new Error("No image generated from AI model");
  } catch (error) {
    console.error("Error generating thumbnail image:", error);
    return {
      imageUrl: "",
      success: false,
      error: error instanceof Error ? error.message : "Unknown error occurred",
    };
  }
}