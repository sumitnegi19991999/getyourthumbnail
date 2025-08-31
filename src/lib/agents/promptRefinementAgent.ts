// Simple prompt refinement without complex agents due to compatibility issues
interface CharacterImage {
  url: string;
  dominance: number;
  description?: string;
}

interface AdditionalInfoInput {
  videoTitle?: string;
  keywords?: string;
  purpose?: string;
  targetAudience?: {
    age?: string;
    gender?: string;
  };
  thumbnailStyle?: string;
  toneEmotion?: string;
  colorTheme?: string;
  textOverlay?: {
    needed: boolean;
    text?: string;
    style?: string;
  };
  contentType?: string;
  branding?: {
    includeLogo: boolean;
    style?: string;
  };
  urgency?: string;
  platformOptimization?: string;
}

function analyzeCharacterImages(images: CharacterImage[]) {
  const sortedImages = images.sort((a, b) => b.dominance - a.dominance);
  
  return sortedImages.map((img, index) => {
    const position = index === 0 ? "primary focus" : index === 1 ? "secondary element" : "background element";
    return {
      url: img.url,
      dominance: img.dominance,
      position,
      description: img.description || "character image",
    };
  });
}

function processAdditionalInfo(info: AdditionalInfoInput) {
  const processedInfo = {
    context: [] as string[],
    style: [] as string[],
    technical: [] as string[],
  };

  if (info.videoTitle) {
    processedInfo.context.push(`Video titled "${info.videoTitle}"`);
  }
  if (info.keywords) {
    processedInfo.context.push(`Keywords: ${info.keywords}`);
  }
  if (info.purpose) {
    processedInfo.context.push(`Purpose: ${info.purpose}`);
  }
  if (info.contentType) {
    processedInfo.context.push(`Content type: ${info.contentType}`);
  }

  if (info.thumbnailStyle) {
    processedInfo.style.push(`${info.thumbnailStyle} style`);
  }
  if (info.toneEmotion) {
    processedInfo.style.push(`${info.toneEmotion} mood`);
  }
  if (info.colorTheme) {
    processedInfo.style.push(`${info.colorTheme} color palette`);
  }

  if (info.targetAudience) {
    const audience = [];
    if (info.targetAudience.age) audience.push(`age ${info.targetAudience.age}`);
    if (info.targetAudience.gender) audience.push(info.targetAudience.gender);
    if (audience.length > 0) {
      processedInfo.technical.push(`Target audience: ${audience.join(", ")}`);
    }
  }

  if (info.textOverlay?.needed) {
    const textStyle = info.textOverlay.style || "bold";
    const text = info.textOverlay.text || "dynamic text";
    processedInfo.technical.push(`Include ${textStyle} text overlay: "${text}"`);
  }

  if (info.branding?.includeLogo) {
    processedInfo.technical.push(`Brand logo placement: ${info.branding.style || "visible"}`);
  }

  if (info.urgency && info.urgency !== "No urgency") {
    processedInfo.technical.push(`Urgency level: ${info.urgency}`);
  }

  if (info.platformOptimization) {
    processedInfo.technical.push(`Optimized for ${info.platformOptimization}`);
  }

  return processedInfo;
}

function enhancePrompt(basePrompt: string) {
  const enhancements = {
    quality: "high-quality, professional",
    format: "YouTube thumbnail, 1280x720 resolution",
    composition: "eye-catching, well-composed",
  };

  return {
    original: basePrompt,
    enhanced: `${enhancements.quality} ${basePrompt}, ${enhancements.format}, ${enhancements.composition}`,
    enhancements,
  };
}

export async function generateRefinedPrompt(userInput: {
  prompt?: string;
  characterImages?: Array<{
    url: string;
    dominance: number;
    description?: string;
  }>;
  additionalInfo?: Record<string, unknown>;
}) {
  try {
    const safeInput = {
      prompt: userInput.prompt || "",
      characterImages: userInput.characterImages || [],
      additionalInfo: userInput.additionalInfo || {},
    };

    // Process the inputs using our helper functions
    const imageAnalysis = analyzeCharacterImages(safeInput.characterImages);
    const additionalInfoProcessed = processAdditionalInfo(safeInput.additionalInfo as AdditionalInfoInput);
    const promptEnhancement = enhancePrompt(safeInput.prompt);

    // Build comprehensive prompt
    let refinedPrompt = promptEnhancement.enhanced;

    // Add character image descriptions
    if (imageAnalysis.length > 0) {
      const imageDescriptions = imageAnalysis.map(img => 
        `${img.description} as ${img.position} (${img.dominance}% dominance)`
      ).join(", ");
      refinedPrompt += `, featuring ${imageDescriptions}`;
    }

    // Add style information
    if (additionalInfoProcessed.style.length > 0) {
      refinedPrompt += `, ${additionalInfoProcessed.style.join(", ")}`;
    }

    // Add technical requirements
    if (additionalInfoProcessed.technical.length > 0) {
      refinedPrompt += `, ${additionalInfoProcessed.technical.join(", ")}`;
    }

    // Add context if available
    if (additionalInfoProcessed.context.length > 0) {
      refinedPrompt += `. Context: ${additionalInfoProcessed.context.join(", ")}`;
    }

    return {
      refinedPrompt,
      metadata: {
        agentName: "Simple Prompt Refinement",
        processedAt: new Date().toISOString(),
        inputSummary: {
          hasBasePrompt: !!userInput.prompt,
          imageCount: userInput.characterImages?.length || 0,
          additionalFieldsCount: Object.keys(userInput.additionalInfo || {}).length,
        },
      },
    };
  } catch (error) {
    console.error("Error generating refined prompt:", error);
    // Return a fallback refined prompt instead of throwing
    return {
      refinedPrompt: userInput.prompt || "Generate a high-quality YouTube thumbnail, 1280x720 resolution, eye-catching and professional",
      metadata: {
        agentName: "Fallback Prompt Refinement",
        processedAt: new Date().toISOString(),
        inputSummary: {
          hasBasePrompt: !!userInput.prompt,
          imageCount: userInput.characterImages?.length || 0,
          additionalFieldsCount: Object.keys(userInput.additionalInfo || {}).length,
        },
      },
    };
  }
}