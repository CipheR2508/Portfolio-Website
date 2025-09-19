import React from 'react';
import { Award, ExternalLink, Calendar } from 'lucide-react';
import { certifications } from '../data/portfolio';

export const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20 bg-neutral-light dark:bg-neutral-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary-dark dark:text-primary-light mb-16">
            Certifications
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="bg-neutral-light dark:bg-accent-light p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-primary-dark" />
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-primary-dark dark:text-primary-light mb-2">
                      {cert.name}
                    </h3>
                    <p className="text-accent-primary font-semibold mb-2">
                      {cert.issuer}
                    </p>
                    <div className="flex items-center text-primary-dark dark:text-primary-light mb-0">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>{cert.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};