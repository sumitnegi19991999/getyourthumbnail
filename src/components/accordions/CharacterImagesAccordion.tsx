"use client";

import { useState } from 'react';
import { ChevronDown, ChevronUp, Images, Upload, X } from 'lucide-react';
import Image from 'next/image';
import { CharacterImage } from '@/types';

interface CharacterImagesAccordionProps {
  images: CharacterImage[];
  onChange: (images: CharacterImage[]) => void;
}

export function CharacterImagesAccordion({ images, onChange }: CharacterImagesAccordionProps) {
  const [isOpen, setIsOpen] = useState(true);

  const handleFileUpload = (files: FileList | null) => {
    if (!files) return;

    const newImages: CharacterImage[] = [];
    Array.from(files).slice(0, 10 - images.length).forEach((file, index) => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => {
          const newImage: CharacterImage = {
            id: `image-${Date.now()}-${index}`,
            url: reader.result as string,
            file: file,
            dominance: 50,
            description: ''
          };
          
          newImages.push(newImage);
          if (newImages.length === Math.min(files.length, 10 - images.length)) {
            onChange([...images, ...newImages]);
          }
        };
        reader.readAsDataURL(file);
      }
    });
  };

  const updateImageDominance = (id: string, dominance: number) => {
    onChange(images.map(img => 
      img.id === id ? { ...img, dominance } : img
    ));
  };

  const updateImageDescription = (id: string, description: string) => {
    onChange(images.map(img => 
      img.id === id ? { ...img, description } : img
    ));
  };

  const removeImage = (id: string) => {
    onChange(images.filter(img => img.id !== id));
  };

  return (
    <div className="border border-gray-200 dark:border-gray-600 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-left bg-gray-50 dark:bg-gray-700 rounded-t-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Images className="w-5 h-5 text-green-600" />
          <span className="font-semibold text-gray-900 dark:text-white">
            Character Images ({images.length}/10)
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      
      {isOpen && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-600 space-y-4">
          {/* Upload Area */}
          {images.length < 10 && (
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 text-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleFileUpload(e.target.files)}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  Click to upload images or drag and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  PNG, JPG up to 10MB each. Maximum {10 - images.length} more images.
                </p>
              </label>
            </div>
          )}

          {/* Image List */}
          <div className="space-y-4">
            {images.map((image) => (
              <div key={image.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                <div className="flex gap-4">
                  {/* Image Preview */}
                  <div className="relative w-20 h-20 flex-shrink-0">
                    <Image
                      src={image.url}
                      alt="Character"
                      fill
                      className="object-cover rounded-lg"
                    />
                    <button
                      onClick={() => removeImage(image.id)}
                      className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-xs"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  
                  {/* Controls */}
                  <div className="flex-1 space-y-3">
                    {/* Description */}
                    <input
                      type="text"
                      placeholder="Optional description (e.g., 'excited reviewer', 'smartphone')"
                      value={image.description || ''}
                      onChange={(e) => updateImageDescription(image.id, e.target.value)}
                      className="w-full px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                    />
                    
                    {/* Dominance Slider */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Dominance
                        </label>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {image.dominance}%
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={image.dominance}
                        onChange={(e) => updateImageDominance(image.id, parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
                      />
                      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>Background</span>
                        <span>Foreground</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {images.length === 0 && (
            <p className="text-center text-gray-500 dark:text-gray-400 text-sm py-4">
              Upload images to include characters, objects, or elements in your thumbnail
            </p>
          )}
        </div>
      )}
    </div>
  );
}