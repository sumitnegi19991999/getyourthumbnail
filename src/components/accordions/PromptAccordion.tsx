"use client";

import { useState } from 'react';
import { ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';

interface PromptAccordionProps {
  prompt: string;
  onChange: (prompt: string) => void;
}

export function PromptAccordion({ prompt, onChange }: PromptAccordionProps) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="border border-gray-200 dark:border-gray-600 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-left bg-gray-50 dark:bg-gray-700 rounded-t-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
      >
        <div className="flex items-center gap-3">
          <MessageSquare className="w-5 h-5 text-blue-600" />
          <span className="font-semibold text-gray-900 dark:text-white">Prompt</span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      
      {isOpen && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-600">
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Describe your desired thumbnail
            </label>
            <textarea
              value={prompt}
              onChange={(e) => onChange(e.target.value)}
              placeholder="e.g., Tech reviewer holding new smartphone with excited expression..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 resize-none"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Be specific about expressions, objects, poses, and style preferences
            </p>
          </div>
        </div>
      )}
    </div>
  );
}