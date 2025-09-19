import React from 'react';
import { Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary text-primary py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p className="flex items-center space-x-2">
              <span>© {new Date().getFullYear()} {personalInfo.name}</span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>and React</span>
              </span>
            </p>
          </div>
          
          <div className="text-sm text-secondary">
            <p>Designed & Built by {personalInfo.name}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};