export interface CharacterImage {
  id: string;
  url: string;
  file: File;
  dominance: number;
  description?: string;
}

export interface TargetAudience {
  age: string;
  gender: string;
}

export interface TextOverlay {
  needed: boolean;
  text?: string;
  style?: string;
}

export interface Branding {
  includeLogo: boolean;
  style?: string;
}

export interface AdditionalInfo {
  videoTitle?: string;
  keywords?: string;
  purpose?: string;
  targetAudience?: TargetAudience;
  thumbnailStyle?: string;
  toneEmotion?: string;
  colorTheme?: string;
  textOverlay?: TextOverlay;
  contentType?: string;
  branding?: Branding;
  urgency?: string;
  platformOptimization?: string;
}

export interface ThumbnailData {
  prompt: string;
  characterImages: CharacterImage[];
  additionalInfo: AdditionalInfo;
}

export interface GenerationResult {
  imageUrl: string;
  refinedPrompt: string;
  metadata?: {
    agentName: string;
    processedAt: string;
    inputSummary: {
      hasBasePrompt: boolean;
      imageCount: number;
      additionalFieldsCount: number;
    };
  };
}