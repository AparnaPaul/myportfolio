import React from 'react';
import { Card } from './ui/card';
import { Code, Brain, Users, Rocket } from 'lucide-react';

const About = ({ isVisible }) => {
  const highlights = [
    {
      icon: Brain,
      title: 'AI Engineering',
      description: 'Specializing in AI agents, RAG, and intelligent automation'
    },
    {
      icon: Code,
      title: 'Full-Stack Development',
      description: '2+ years building scalable MERN stack applications'
    },
    {
      icon: Users,
      title: 'Stakeholder Collaboration',
      description: 'Proven track record working with cross-functional teams'
    },
    {
      icon: Rocket,
      title: 'Problem Solver',
      description: 'End-to-end development from concept to deployment'
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-[#0F1A2E]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Story */}
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
            <p className="text-lg text-[#94A3B8] leading-relaxed">
              I'm an <span className="text-[#00D9FF] font-semibold">AI Engineer</span> and <span className="text-[#00D9FF] font-semibold">Full-Stack Developer</span> passionate about creating intelligent solutions that make a real impact.
            </p>
            <p className="text-lg text-[#94A3B8] leading-relaxed">
              Currently completing my <span className="text-[#00D9FF] font-semibold">AI CAP B1 certification</span>, focusing on AI agents, RAG, and automation. With a <span className="text-[#00D9FF] font-semibold">Master's in IT (Enterprise Management)</span> from the University of South Australia and <span className="text-[#00D9FF] font-semibold">2 years of professional experience</span> at IBS Software, I bring both technical expertise and business acumen to every project.
            </p>
            <p className="text-lg text-[#94A3B8] leading-relaxed">
              My journey spans from building robust MERN stack applications to developing cutting-edge AI solutions. I thrive on solving complex problems and collaborating with diverse teams to deliver exceptional results.
            </p>
          </div>

          {/* Right - Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card
                  key={index}
                  className={`bg-[#1E293B] border-[#334155] p-6 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/20 ${
                    isVisible ? 'animate-fade-in-up' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${0.2 + index * 0.1}s` }}
                >
                  <div className="space-y-3">
                    <div className="w-12 h-12 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center">
                      <Icon className="text-[#00D9FF]" size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-[#F8FAFC]">{item.title}</h3>
                    <p className="text-sm text-[#94A3B8]">{item.description}</p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;