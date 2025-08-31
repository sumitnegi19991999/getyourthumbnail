"use client";

import Image from 'next/image';
import { GenerationResult } from '@/types';
import { Loader2, Download, Wand2 } from 'lucide-react';

interface ThumbnailDisplayProps {
  result: GenerationResult | null;
  isGenerating: boolean;
  onGenerate: () => void;
  canGenerate: boolean;
}

export function ThumbnailDisplay({ result, isGenerating, onGenerate, canGenerate }: ThumbnailDisplayProps) {
  const handleDownload = () => {
    if (result?.imageUrl) {
      const link = document.createElement('a');
      link.href = result.imageUrl;
      link.download = 'youtube-thumbnail.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Generated Thumbnail
      </h2>
      
      <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-6 relative">
        {isGenerating ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2 text-blue-500" />
              <p className="text-gray-600 dark:text-gray-400">Generating thumbnail...</p>
            </div>
          </div>
        ) : result?.imageUrl ? (
          <Image
            src={result.imageUrl}
            alt="Generated Thumbnail"
            fill
            className="object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-gray-500 dark:text-gray-400">
              <Wand2 className="w-12 h-12 mx-auto mb-2" />
              <p>Your thumbnail will appear here</p>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <button
          onClick={onGenerate}
          disabled={!canGenerate || isGenerating}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              Generate Thumbnail
            </>
          )}
        </button>

        {result?.imageUrl && (
          <button
            onClick={handleDownload}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Thumbnail
          </button>
        )}
      </div>

      {result?.refinedPrompt && (
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Refined Prompt:</h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">{result.refinedPrompt}</p>
        </div>
      )}
    </div>
  );
}