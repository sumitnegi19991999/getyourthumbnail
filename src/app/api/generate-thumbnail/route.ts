import { NextRequest, NextResponse } from 'next/server';
import { generateRefinedPrompt } from '@/lib/agents/promptRefinementAgent';
import { generateThumbnailImage } from '@/lib/imageGeneration';
import { ThumbnailData } from '@/types';

export async function POST(req: NextRequest) {
  try {
    const body: ThumbnailData = await req.json();

    if (!body.prompt || body.prompt.trim().length === 0) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      );
    }

    console.log('Generating refined prompt...');
    const promptResult = await generateRefinedPrompt({
      prompt: body.prompt,
      characterImages: body.characterImages || [],
      additionalInfo: (body.additionalInfo as Record<string, unknown>) || {},
    });

    console.log('Refined prompt:', promptResult.refinedPrompt);

    console.log('Generating thumbnail image...');
    const imageResult = await generateThumbnailImage({
      prompt: promptResult.refinedPrompt,
      characterImages: body.characterImages || [],
    });

    if (!imageResult.success) {
      const errorMessage = imageResult.error || 'Failed to generate image';
      const isTimeout = errorMessage.includes('503') || errorMessage.includes('UNAVAILABLE') || errorMessage.includes('Deadline expired');
      
      return NextResponse.json(
        { 
          error: isTimeout 
            ? 'The AI service is currently busy. Please try again in a few moments.'
            : errorMessage
        },
        { status: isTimeout ? 503 : 500 }
      );
    }

    return NextResponse.json({
      imageUrl: imageResult.imageUrl,
      refinedPrompt: promptResult.refinedPrompt,
      metadata: promptResult.metadata,
    });
  } catch (error) {
    console.error('Error in generate-thumbnail API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}