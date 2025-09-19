import React from 'react';
import { personalInfo } from '../data/portfolio';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-16">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-1 gap-12 items-center">
            <div className="space-y-6 max-w-3xl mx-auto">
              <p className="text-lg text-secondary leading-relaxed">
                I'm a passionate full-stack developer with over 4 years of experience creating 
                digital solutions that make a difference. My journey in technology began with 
                curiosity and has evolved into a career dedicated to crafting exceptional user experiences.
              </p>
              
              <p className="text-lg text-secondary leading-relaxed">
                I specialize in modern web technologies and have a keen eye for design. 
                Whether it's building scalable backend systems or creating intuitive user interfaces, 
                I approach every project with attention to detail and a commitment to excellence.
              </p>
              
              <p className="text-lg text-secondary leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community.
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <div className="bg-secondary px-4 py-2 rounded-lg">
                  <span className="text-accent-primary font-medium">📍 {personalInfo.location}</span>
                </div>
                <div className="bg-secondary px-4 py-2 rounded-lg">
                  <span className="text-accent-primary font-medium">💼 Available for opportunities</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};