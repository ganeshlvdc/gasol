import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-r from-navy via-[#1a2332] to-navy text-white py-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center relative">
          <div className="absolute inset-0 bg-gradient-to-r from-gold/5 to-blue-500/5 rounded-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className="h-6 w-6 text-gold" />
              <p className="text-2xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
                CourseWorks
              </p>
              <Sparkles className="h-6 w-6 text-gold" />
            </div>
            <p className="text-gray-300 text-lg mb-4">
            Professional assignment solver for university courses
          </p>
            <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm">
              <span>© 2025 CourseWorks. Made with</span>
              <Heart className="h-4 w-4 text-red-400 animate-pulse" />
              <span>for students worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};