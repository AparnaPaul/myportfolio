import React from 'react';
import { Card } from './ui/card';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';

const Contact = ({ isVisible }) => {

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'aparnapaul55@gmail.com',
      href: 'mailto:aparnapaul55@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '0484 531 654',
      href: 'tel:+61484531654'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Adelaide, South Australia',
      href: null
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'aparna--paul',
      href: 'https://www.linkedin.com/in/aparna--paul'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'AparnaPaul',
      href: 'https://github.com/AparnaPaul'
    }
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-[#0F1A2E]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, innovative projects, and collaborations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <Card
                  key={index}
                  className={`bg-[#1E293B] border-[#334155] p-6 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/20 ${
                    isVisible ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-4 group"
                    >
                      <div className="w-14 h-14 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#00D9FF]/20 transition-colors">
                        <Icon className="text-[#00D9FF]" size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[#64748B] mb-1">{info.label}</p>
                        <p className="text-[#F8FAFC] font-medium group-hover:text-[#00D9FF] transition-colors text-lg">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center shrink-0">
                        <Icon className="text-[#00D9FF]" size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[#64748B] mb-1">{info.label}</p>
                        <p className="text-[#F8FAFC] font-medium text-lg">{info.value}</p>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;