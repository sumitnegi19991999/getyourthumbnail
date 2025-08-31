"use client";

import { useState } from 'react';
import { ChevronDown, ChevronUp, Settings } from 'lucide-react';
import { AdditionalInfo } from '@/types';

interface AdditionalInfoAccordionProps {
  info: AdditionalInfo;
  onChange: (info: AdditionalInfo) => void;
}

const dropdownOptions = {
  purpose: [
    "Increase Clicks",
    "Convey a Message", 
    "Build Brand Identity",
    "Highlight Product/Service",
    "Promote Event",
    "Entertainment / Fun",
    "Educational / Informational",
    "Other"
  ],
  ageRanges: [
    "13-18",
    "18-24", 
    "25-34",
    "35-44",
    "45+"
  ],
  genders: [
    "Male",
    "Female", 
    "Non-binary",
    "All Genders"
  ],
  thumbnailStyles: [
    "Minimalistic",
    "Bold & Colorful",
    "Professional",
    "Casual / Fun",
    "Dramatic / High Contrast", 
    "Cartoon / Illustration",
    "Realistic / Photographic",
    "Other"
  ],
  toneEmotions: [
    "Exciting / Energetic",
    "Friendly / Approachable",
    "Professional / Serious",
    "Inspirational / Motivational",
    "Funny / Playful",
    "Mysterious / Intriguing",
    "Happy / Positive",
    "Surprised / Shocked",
    "Sad / Emotional",
    "Angry / Intense",
    "Confident / Powerful", 
    "Neutral / Informative",
    "Other"
  ],
  colorThemes: [
    "Bright & Vibrant",
    "Dark & Moody",
    "Pastel / Soft",
    "Neutral / Minimal",
    "Brand Colors",
    "Other"
  ],
  textStyles: [
    "Big & Bold",
    "Clean & Simple",
    "Handwritten / Script",
    "Outlined / 3D",
    "Other"
  ],
  contentTypes: [
    "Tutorial / How-to",
    "Vlog / Lifestyle", 
    "Gaming",
    "Tech Review",
    "Unboxing / Product Review",
    "Travel",
    "News / Commentary",
    "Entertainment / Comedy",
    "Educational",
    "Other"
  ],
  brandingStyles: [
    "Subtle",
    "Visible but not dominant",
    "Strongly Branded"
  ],
  urgencyLevels: [
    "No urgency",
    "Mild urgency (trending / current)",
    "High urgency (breaking / limited time)"
  ],
  platformOptimizations: [
    "YouTube Homepage",
    "YouTube Suggested Videos",
    "YouTube Shorts",
    "Other"
  ]
};

export function AdditionalInfoAccordion({ info, onChange }: AdditionalInfoAccordionProps) {
  const [isOpen, setIsOpen] = useState(false);

  const updateInfo = (key: keyof AdditionalInfo, value: string | boolean) => {
    onChange({ ...info, [key]: value });
  };

  const updateNestedInfo = (parentKey: keyof AdditionalInfo, childKey: string, value: string | boolean) => {
    const currentValue = info[parentKey];
    onChange({
      ...info,
      [parentKey]: {
        ...(currentValue && typeof currentValue === 'object' ? currentValue : {}),
        [childKey]: value
      }
    });
  };

  return (
    <div className="border border-gray-200 dark:border-gray-600 rounded-lg">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between text-left bg-gray-50 dark:bg-gray-700 rounded-t-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Settings className="w-5 h-5 text-purple-600" />
          <span className="font-semibold text-gray-900 dark:text-white">Additional Info</span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-gray-500" />
        ) : (
          <ChevronDown className="w-5 h-5 text-gray-500" />
        )}
      </button>
      
      {isOpen && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-600 space-y-6">
          {/* Video Title */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Video Title
            </label>
            <input
              type="text"
              value={info.videoTitle || ''}
              onChange={(e) => updateInfo('videoTitle', e.target.value)}
              placeholder="e.g., iPhone 16 Pro Max HONEST Review"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          {/* Keywords */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Keywords (comma-separated)
            </label>
            <input
              type="text"
              value={info.keywords || ''}
              onChange={(e) => updateInfo('keywords', e.target.value)}
              placeholder="e.g., iPhone 16, review, tech, smartphone"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            />
          </div>

          {/* Purpose */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Purpose
            </label>
            <select
              value={info.purpose || ''}
              onChange={(e) => updateInfo('purpose', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select purpose...</option>
              {dropdownOptions.purpose.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Target Audience */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Target Audience</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Age Range
                </label>
                <select
                  value={info.targetAudience?.age || ''}
                  onChange={(e) => updateNestedInfo('targetAudience', 'age', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select age range...</option>
                  {dropdownOptions.ageRanges.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Gender
                </label>
                <select
                  value={info.targetAudience?.gender || ''}
                  onChange={(e) => updateNestedInfo('targetAudience', 'gender', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="">Select gender...</option>
                  {dropdownOptions.genders.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Thumbnail Style */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Thumbnail Style
            </label>
            <select
              value={info.thumbnailStyle || ''}
              onChange={(e) => updateInfo('thumbnailStyle', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select style...</option>
              {dropdownOptions.thumbnailStyles.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Tone/Emotion */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Tone/Emotion
            </label>
            <select
              value={info.toneEmotion || ''}
              onChange={(e) => updateInfo('toneEmotion', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select tone...</option>
              {dropdownOptions.toneEmotions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Color Theme */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Color Theme
            </label>
            <select
              value={info.colorTheme || ''}
              onChange={(e) => updateInfo('colorTheme', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select color theme...</option>
              {dropdownOptions.colorThemes.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Text Overlay */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Text Overlay</h4>
            
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="textOverlayNeeded"
                checked={info.textOverlay?.needed || false}
                onChange={(e) => updateNestedInfo('textOverlay', 'needed', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
              />
              <label htmlFor="textOverlayNeeded" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Include text overlay
              </label>
            </div>

            {info.textOverlay?.needed && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Text
                  </label>
                  <input
                    type="text"
                    value={info.textOverlay?.text || ''}
                    onChange={(e) => updateNestedInfo('textOverlay', 'text', e.target.value)}
                    placeholder="e.g., WORTH IT?!"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Text Style
                  </label>
                  <select
                    value={info.textOverlay?.style || ''}
                    onChange={(e) => updateNestedInfo('textOverlay', 'style', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Select style...</option>
                    {dropdownOptions.textStyles.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Content Type */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Content Type
            </label>
            <select
              value={info.contentType || ''}
              onChange={(e) => updateInfo('contentType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select content type...</option>
              {dropdownOptions.contentTypes.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Branding */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900 dark:text-white">Branding</h4>
            
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="includeLogo"
                checked={info.branding?.includeLogo || false}
                onChange={(e) => updateNestedInfo('branding', 'includeLogo', e.target.checked)}
                className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-700 dark:focus:ring-offset-gray-700 focus:ring-2 dark:bg-gray-600 dark:border-gray-500"
              />
              <label htmlFor="includeLogo" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Include logo/branding
              </label>
            </div>

            {info.branding?.includeLogo && (
              <div className="pl-7">
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                    Branding Style
                  </label>
                  <select
                    value={info.branding?.style || ''}
                    onChange={(e) => updateNestedInfo('branding', 'style', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  >
                    <option value="">Select branding style...</option>
                    {dropdownOptions.brandingStyles.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Urgency */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Urgency
            </label>
            <select
              value={info.urgency || ''}
              onChange={(e) => updateInfo('urgency', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select urgency level...</option>
              {dropdownOptions.urgencyLevels.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          {/* Platform Optimization */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Platform Optimization
            </label>
            <select
              value={info.platformOptimization || ''}
              onChange={(e) => updateInfo('platformOptimization', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="">Select platform...</option>
              {dropdownOptions.platformOptimizations.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}