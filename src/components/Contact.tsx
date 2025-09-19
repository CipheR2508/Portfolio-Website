import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    const mailtoLink = `mailto:${personalInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
    window.location.href = mailtoLink;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-primary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-primary mb-16">
            Get In Touch
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Let's Connect
                </h3>
                <p className="text-lg text-secondary mb-8 leading-relaxed">
                  I'm always interested in new opportunities and exciting projects. 
                  Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary-dark" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary-dark dark:text-primary-light">Email</h4>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-accent-primary hover:text-accent-secondary transition-colors duration-200"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary-dark" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary-dark dark:text-primary-light">Phone</h4>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-accent-primary hover:text-accent-secondary transition-colors duration-200"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-accent-primary rounded-full flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-primary-dark" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary-dark dark:text-primary-light">Location</h4>
                    <p className="text-primary-dark dark:text-primary-light">{personalInfo.location}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-4 pt-6">
                <a
                  href="#"
                  className="w-12 h-12 bg-neutral-light dark:bg-accent-light rounded-full flex items-center justify-center text-primary-dark dark:text-primary-light hover:text-accent-primary dark:hover:text-accent-primary transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-neutral-light dark:bg-accent-light rounded-full flex items-center justify-center text-primary-dark dark:text-primary-light hover:text-accent-primary dark:hover:text-accent-primary transition-all duration-300 hover:scale-110 shadow-lg"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-neutral-light dark:bg-accent-light p-8 rounded-xl shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary-dark dark:text-primary-light mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-accent-light dark:border-accent-dark rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent bg-neutral-light dark:bg-accent-light text-primary-dark dark:text-primary-light transition-colors duration-200"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary-dark dark:text-primary-light mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-accent-light dark:border-accent-dark rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent bg-neutral-light dark:bg-accent-light text-primary-dark dark:text-primary-light transition-colors duration-200"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-primary-dark dark:text-primary-light mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-accent-light dark:border-accent-dark rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent bg-neutral-light dark:bg-accent-light text-primary-dark dark:text-primary-light transition-colors duration-200"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary-dark dark:text-primary-light mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-accent-light dark:border-accent-dark rounded-lg focus:ring-2 focus:ring-accent-primary focus:border-transparent bg-neutral-light dark:bg-accent-light text-primary-dark dark:text-primary-light transition-colors duration-200 resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-accent-primary text-primary-dark rounded-lg hover:bg-accent-secondary transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};