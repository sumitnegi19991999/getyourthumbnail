"use client";

import { SignedIn, SignedOut, SignInButton, SignUpButton } from '@clerk/nextjs';
import { ThumbnailGenerator } from '@/components/ThumbnailGenerator';
import { Zap, Play } from 'lucide-react';

export default function Home() {
  return (
    <>
      <SignedOut>
        <div className="relative min-h-screen w-screen overflow-hidden">
          {/* Background Video */}
          <video 
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay 
            muted 
            loop 
            playsInline
            src="https://cdn.midjourney.com/video/5904fc42-5855-445f-b25b-8ba0039a9d62/0.mp4"
          />
          
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/60" />
          
          {/* Navbar */}
          <nav className="absolute top-0 left-0 right-0 z-50 px-8 py-6 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-[#6C63FF] to-[#38BDF8] flex items-center justify-center">
                <span className="text-white font-bold text-sm">GT</span>
              </div>
              <span className="font-manrope text-white/90 font-medium">GetYourThumbnail</span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="font-manrope text-white/80 hover:text-white transition-colors">Generator</a>
              <a href="#" className="font-manrope text-white/80 hover:text-white transition-colors">Templates</a>
              <a href="#" className="font-manrope text-white/80 hover:text-white transition-colors">Community</a>
            </div>
            
            <div className="flex items-center space-x-4">
              <SignInButton>
                <button className="font-manrope text-white/80 hover:text-white transition-colors text-sm">
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button className="font-manrope bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105">
                  Sign Up
                </button>
              </SignUpButton>
            </div>
          </nav>

          {/* Main Content */}
          <div className="z-10 relative max-w-2xl px-8 pt-32 text-white">
            <h1 className="font-libre-caslon text-6xl font-light tracking-tight leading-[1.1]">
              Supercharge Your
              <br />
              YouTube Channel
            </h1>
            <p className="mt-6 font-manrope text-base font-normal text-white/80 leading-relaxed">
              Create stunning AI-generated thumbnails that drive clicks and engagement. 
              From gaming content to tech reviews, our AI understands what makes 
              thumbnails irresistible to your audience.
            </p>
            <SignInButton>
              <button className="mt-8 bg-white text-black px-6 py-3 rounded-lg font-manrope text-sm font-medium hover:bg-gray-100 transition-all duration-300 hover:scale-105 flex items-center space-x-2">
                <Zap className="w-4 h-4" />
                <span>Start Creating →</span>
              </button>
            </SignInButton>
            
            {/* Feature Pills */}
            <div className="mt-12 flex flex-wrap gap-3">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <span className="font-manrope text-xs text-white/90">AI-Powered</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <span className="font-manrope text-xs text-white/90">Click Magnets</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2">
                <span className="font-manrope text-xs text-white/90">YouTube Optimized</span>
              </div>
            </div>
          </div>

          {/* Decorative Right Side */}
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 z-10">
            <div className="transform rotate-90 origin-center">
              <span className="font-manrope text-xs text-white/60 tracking-widest uppercase">
                THUMBNAIL MAKER, CHAPTER ONE
              </span>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="absolute top-1/4 right-1/4 z-10 animate-pulse">
            <div className="w-3 h-3 bg-white/30 rounded-full" />
          </div>
          <div className="absolute bottom-1/3 right-1/3 z-10 animate-bounce" style={{ animationDelay: '2s' }}>
            <div className="w-2 h-2 bg-white/20 rounded-full" />
          </div>

          {/* Play Button Overlay */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10 opacity-20 hover:opacity-40 transition-opacity cursor-pointer">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center">
              <Play className="w-8 h-8 text-white ml-1" />
            </div>
          </div>

          {/* Bottom Right Copyright */}
          <div className="absolute bottom-8 right-8 z-10">
            <span className="font-manrope text-xs text-white/80">© GetYourThumbnail</span>
          </div>

          {/* Bottom Left Founded Label */}
          <div className="absolute bottom-8 left-8 z-10">
            <span className="font-manrope text-xs text-white/80">✦ Founded in Speed, 2025</span>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden absolute top-6 right-8 z-50">
            <button className="text-white/80 hover:text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </SignedOut>
      
      <SignedIn>
        <div className="min-h-screen bg-slate-50">
          <div className="container mx-auto py-12 px-6">
            <div className="text-center mb-12">
              <h1 className="text-5xl font-bold font-poppins mb-4">
                <span className="bg-gradient-to-r from-[#6C63FF] to-[#38BDF8] bg-clip-text text-transparent">
                  GetYourThumbnail
                </span>
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Create stunning, AI-powered YouTube thumbnails that capture attention and drive clicks
              </p>
            </div>
            <ThumbnailGenerator />
          </div>
        </div>
      </SignedIn>
    </>
  );
}
