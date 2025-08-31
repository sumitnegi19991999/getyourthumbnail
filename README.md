# YouTube Thumbnail Generator

An AI-powered YouTube thumbnail generator that creates eye-catching thumbnails using Google's Gemini AI and OpenAI agents for prompt refinement.

## Features

- **AI-Powered Generation**: Uses Google Gemini 2.5 Flash for high-quality image generation
- **Smart Prompt Refinement**: Intelligent prompt enhancement and character positioning
- **Character Image Upload**: Upload up to 10 images with dominance control sliders
- **Comprehensive Settings**: Detailed options for style, tone, audience targeting, and more
- **Real-time Preview**: See your generated thumbnails instantly
- **Download Support**: Save your thumbnails locally

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd getyourthumbnail
pnpm install
```

### 2. Environment Variables

Copy the `.env.example` file to `.env.local` and fill in your API keys:

```bash
cp .env.example .env.local
```

Required environment variables:
- `GOOGLE_AI_API_KEY`: Your Google AI (Gemini) API key
- `IMAGEKIT_PUBLIC_KEY`: ImageKit public key (optional)
- `IMAGEKIT_PRIVATE_KEY`: ImageKit private key (optional)
- `IMAGEKIT_URL_ENDPOINT`: Your ImageKit URL endpoint (optional)

Note: ImageKit is optional - without it, images will be returned as base64 data URLs.

### 3. Getting API Keys

#### Google AI API Key
1. Go to [Google AI Studio](https://aistudio.google.com/)
2. Create a new project or select existing one
3. Generate an API key
4. Add it to your `.env.local` as `GOOGLE_AI_API_KEY`


#### ImageKit Setup
1. Sign up at [ImageKit](https://imagekit.io/)
2. Get your URL endpoint, public key, and private key from dashboard
3. Add them to your `.env.local`

### 4. Run the Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## How to Use

1. **Add a Prompt**: Describe your desired thumbnail in the prompt section
2. **Upload Character Images**: Add up to 10 images and set their dominance levels using sliders
3. **Configure Additional Settings**: Set target audience, style preferences, text overlays, and more
4. **Generate**: Click "Generate Thumbnail" to create your AI-powered thumbnail
5. **Download**: Save the generated thumbnail to your device

## Project Structure

```
src/
├── app/
│   ├── api/generate-thumbnail/     # API endpoint for thumbnail generation
│   ├── globals.css                 # Global styles
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Home page
├── components/
│   ├── accordions/                 # Accordion components for settings
│   ├── InputPanel.tsx              # Right panel with settings
│   ├── ThumbnailDisplay.tsx        # Left panel with image display
│   └── ThumbnailGenerator.tsx      # Main component
├── lib/
│   ├── agents/                     # OpenAI agents for prompt refinement
│   ├── imageGeneration.ts          # Google GenAI integration
│   └── utils.ts                    # Utility functions
└── types/
    └── index.ts                    # TypeScript type definitions
```

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Google GenAI**: AI image generation
- **Smart Prompt Engineering**: Automated prompt enhancement
- **ImageKit**: Image hosting and optimization
- **Lucide React**: Icons

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - see LICENSE file for details
