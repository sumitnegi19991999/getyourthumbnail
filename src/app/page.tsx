"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton } from '@clerk/nextjs';
import { ThumbnailGenerator } from '@/components/ThumbnailGenerator';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <SignedOut>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Welcome to AI Thumbnail Generator
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Please sign in or create an account to start generating amazing YouTube thumbnails
            </p>
            <div className="flex flex-col gap-4">
              <SignInButton>
                <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors w-full">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="px-6 py-3 border border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors w-full">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </div>
        </div>
      </SignedOut>
      
      <SignedIn>
        <div className="container mx-auto py-8 px-4">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              AI YouTube Thumbnail Generator
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Create eye-catching thumbnails with AI-powered generation
            </p>
          </div>
          <ThumbnailGenerator />
        </div>
      </SignedIn>
    </div>
  );
}
