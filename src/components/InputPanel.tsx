"use client";

import { ThumbnailData } from '@/types';
import { PromptAccordion } from './accordions/PromptAccordion';
import { CharacterImagesAccordion } from './accordions/CharacterImagesAccordion';
import { AdditionalInfoAccordion } from './accordions/AdditionalInfoAccordion';

interface InputPanelProps {
  data: ThumbnailData;
  onChange: (data: ThumbnailData) => void;
}

export function InputPanel({ data, onChange }: InputPanelProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
        Thumbnail Settings
      </h2>
      
      <div className="space-y-4">
        <PromptAccordion 
          prompt={data.prompt}
          onChange={(prompt) => onChange({ ...data, prompt })}
        />
        
        <CharacterImagesAccordion 
          images={data.characterImages}
          onChange={(characterImages) => onChange({ ...data, characterImages })}
        />
        
        <AdditionalInfoAccordion 
          info={data.additionalInfo}
          onChange={(additionalInfo) => onChange({ ...data, additionalInfo })}
        />
      </div>
    </div>
  );
}