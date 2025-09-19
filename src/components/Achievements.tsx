import React from 'react';
import { Trophy, Calendar, Tag } from 'lucide-react';
import { achievements } from '../data/portfolio';

export const Achievements: React.FC = () => {
  const categories = [...new Set(achievements.map(achievement => achievement.category))];
  
  return (
    <section id="achievements" className="py-20 bg-neutral-light dark:bg-neutral-dark">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary-dark dark:text-primary-light mb-16">
            Achievements
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className="bg-neutral-light dark:bg-accent-light p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-full flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-primary-dark" />
                    </div>
                  </div>
                  
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-primary-dark dark:text-primary-light mb-3">
                      {achievement.title}
                    </h3>
                                         <p className="text-primary-dark dark:text-primary-light mb-4 leading-relaxed">
                      {achievement.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                                             <div className="flex items-center text-primary-dark dark:text-primary-light">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm">{achievement.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Tag className="w-4 h-4 mr-2 text-accent-primary" />
                        <span className="text-sm text-accent-primary font-medium">
                          {achievement.category}
                        </span>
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