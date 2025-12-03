import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Sparkles, TrendingUp, Target, Zap } from 'lucide-react';

const CurrentlyLearning = ({ isVisible }) => {
  const learningItems = [
    {
      icon: Sparkles,
      title: 'AI Agents Development',
      description: 'Building autonomous AI agents that can perform complex tasks and make decisions',
      status: 'Active'
    },
    {
      icon: TrendingUp,
      title: 'RAG Systems',
      description: 'Implementing Retrieval-Augmented Generation for enhanced AI applications',
      status: 'Active'
    },
    {
      icon: Target,
      title: 'Prompt Engineering',
      description: 'Mastering advanced prompt techniques for optimal AI model performance',
      status: 'Active'
    },
    {
      icon: Zap,
      title: 'AI Automation',
      description: 'Creating intelligent automation workflows for business process optimization',
      status: 'Active'
    }
  ];

  return (
    <section id="learning" className="py-24 px-6 bg-[#0A192F]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <div className="inline-block mb-4">
            <Badge className="bg-[#FF6B6B]/20 text-[#FF6B6B] border-[#FF6B6B]/30 text-lg px-6 py-2 animate-pulse">
              Currently Learning
            </Badge>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            <span className="gradient-text">Expanding</span> My Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Currently completing <span className="text-[#00D9FF] font-semibold">AI CAP B1 Certification</span> - 
            mastering the cutting edge of AI engineering and automation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <Card
                key={index}
                className={`bg-[#1E293B] border-[#334155] p-6 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/20 relative overflow-hidden group ${
                  isVisible ? 'animate-fade-in-up' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/0 to-[#00D9FF]/0 group-hover:from-[#00D9FF]/5 group-hover:to-[#00D9FF]/10 transition-all duration-300"></div>

                <div className="relative space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center group-hover:bg-[#00D9FF]/20 transition-colors duration-300">
                      <Icon className="text-[#00D9FF]" size={24} />
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border-green-400/30 text-xs">
                      {item.status}
                    </Badge>
                  </div>
                  <h3 className="text-lg font-bold text-[#F8FAFC]">{item.title}</h3>
                  <p className="text-sm text-[#94A3B8] leading-relaxed">{item.description}</p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Progress Bar Visualization */}
        <div className={`mt-12 max-w-2xl mx-auto ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <Card className="bg-[#1E293B] border-[#334155] p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-[#F8FAFC]">AI CAP B1 Certification Progress</h3>
                <Badge className="bg-[#00D9FF]/20 text-[#00D9FF] border-[#00D9FF]/30">2025</Badge>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#94A3B8]">Completion Status</span>
                  <span className="text-[#00D9FF] font-semibold">In Progress</span>
                </div>
                <div className="w-full bg-[#0F1A2E] rounded-full h-3 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] rounded-full transition-all duration-1000 ease-out animate-pulse"
                    style={{ width: '65%' }}
                  ></div>
                </div>
              </div>
              <p className="text-sm text-[#94A3B8]">
                Deep diving into AI agents, RAG systems, and automation workflows to build next-generation intelligent solutions
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CurrentlyLearning;