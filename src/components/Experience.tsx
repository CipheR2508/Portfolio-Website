import React from 'react';
import { MapPin, Calendar } from 'lucide-react';
import { experiences } from '../data/portfolio';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-neutral-light dark:bg-neutral-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary-dark dark:text-primary-light mb-16">
            Work Experience
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent-primary"></div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={exp.id} className="relative pl-20">
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-4 h-4 bg-accent-primary rounded-full border-4 border-neutral-light dark:border-neutral-dark"></div>
                  
                  <div className="bg-neutral-light dark:bg-accent-light p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-primary-dark dark:text-primary-light mb-2">
                          {exp.title}
                        </h3>
                        <h4 className="text-xl text-accent-primary font-semibold mb-2">
                          {exp.company}
                        </h4>
                      </div>
                      <div className="flex flex-col md:items-end space-y-2">
                        <div className="flex items-center text-primary-dark dark:text-primary-light">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center text-primary-dark dark:text-primary-light">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="text-primary-dark dark:text-primary-light flex items-start">
                          <span className="text-accent-primary mr-2 mt-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {exp.technologies && (
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-accent-light dark:bg-accent-dark text-primary-dark dark:text-accent-primary text-sm rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};