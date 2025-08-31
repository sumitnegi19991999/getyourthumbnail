"use client";

import { useState } from 'react';
import { ThumbnailDisplay } from './ThumbnailDisplay';
import { InputPanel } from './InputPanel';
import { ThumbnailData, GenerationResult } from '@/types';

export function ThumbnailGenerator() {
  const [thumbnailData, setThumbnailData] = useState<ThumbnailData>({
    prompt: "",
    characterImages: [],
    additionalInfo: {}
  });
  const [generationResult, setGenerationResult] = useState<GenerationResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-thumbnail', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(thumbnailData),
      });

      if (!response.ok) {
        throw new Error('Failed to generate thumbnail');
      }

      const result = await response.json();
      setGenerationResult(result);
    } catch (error) {
      console.error('Error generating thumbnail:', error);
      alert('Failed to generate thumbnail. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
      {/* Left side - Thumbnail Display */}
      <div className="order-2 lg:order-1">
        <ThumbnailDisplay 
          result={generationResult}
          isGenerating={isGenerating}
          onGenerate={handleGenerate}
          canGenerate={thumbnailData.prompt.trim().length > 0}
        />
      </div>
      
      {/* Right side - Input Panel */}
      <div className="order-1 lg:order-2">
        <InputPanel 
          data={thumbnailData}
          onChange={setThumbnailData}
        />
      </div>
    </div>
  );
}