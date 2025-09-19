import React from 'react';
import { GraduationCap, MapPin, Calendar, Award } from 'lucide-react';
import { education } from '../data/portfolio';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-neutral-light dark:bg-neutral-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary-dark dark:text-primary-light mb-16">
            Education
          </h2>
          
          <div className="space-y-8">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="bg-neutral-light dark:bg-accent-light p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-primary-dark" />
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-primary-dark dark:text-primary-light mb-2">
                          {edu.degree}
                        </h3>
                        <h4 className="text-xl text-accent-primary font-semibold mb-2">
                          {edu.institution}
                        </h4>
                      </div>
                      <div className="flex flex-col md:items-end space-y-2">
                        <div className="flex items-center text-primary-dark dark:text-primary-light">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center text-primary-dark dark:text-primary-light">
                          <MapPin className="w-4 h-4 mr-2" />
                          <span>{edu.location}</span>
                        </div>
                        {edu.gpa && (
                          <div className="flex items-center text-accent-primary font-semibold">
                            <Award className="w-4 h-4 mr-2" />
                            <span>GPA: {edu.gpa}</span>
                          </div>
                        )}
                      </div>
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