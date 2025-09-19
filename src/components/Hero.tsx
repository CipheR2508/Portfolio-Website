import React from 'react';
import { ChevronDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

interface HeroProps {
  onScrollToNext: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToNext }) => {
  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-bg-secondary via-bg-primary to-bg-secondary">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          
          <div className="animate-slide-up">
            <h1 className="text-5xl md:text-7xl font-bold text-primary mb-4">
              {personalInfo.name}
            </h1>
            <h2 className="text-2xl md:text-3xl text-accent-primary mb-6 font-light">
              {personalInfo.title}
            </h2>
            <p className="text-lg md:text-xl text-secondary mb-8 max-w-2xl mx-auto leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-delay">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center space-x-2 px-6 py-3 bg-accent-primary text-white rounded-lg hover:bg-accent-secondary transition-all duration-300 hover:scale-105 shadow-lg"
            >
              <Mail className="w-5 h-5" />
              <span>Get In Touch</span>
            </a>
            <a
              href={`tel:${personalInfo.phone}`}
              className="flex items-center space-x-2 px-6 py-3 border-2 border-accent-primary text-accent-primary rounded-lg hover:bg-accent-primary hover:text-white transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              <span>Call Me</span>
            </a>
          </div>

          <div className="flex justify-center space-x-6 animate-fade-in-delay-2">
            <a
              href="#"
              className="p-3 rounded-full bg-secondary text-primary hover:text-accent-primary transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <Github className="w-6 h-6" />
            </a>
            <a
              href="#"
              className="p-3 rounded-full bg-secondary text-primary hover:text-accent-primary transition-all duration-300 hover:scale-110 shadow-lg"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
      </div>

      <button
        onClick={onScrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
      >
        <ChevronDown className="w-8 h-8 text-accent-primary" />
      </button>
    </section>
  );
};