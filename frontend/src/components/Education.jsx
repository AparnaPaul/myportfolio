import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, Award, MapPin, Calendar } from 'lucide-react';

const Education = ({ isVisible }) => {
  const education = [
    {
      degree: 'AI CAP B1 Certification',
      institution: 'AI Certification Program',
      location: 'Online',
      period: '2025 (In Progress)',
      status: 'in-progress',
      focus: ['AI Agents', 'RAG', 'Automation', 'Prompt Engineering', 'Generative AI'],
      description: 'Intensive certification program focused on building autonomous AI agents and advanced automation systems'
    },
    {
      degree: 'Full Stack Development',
      institution: 'Illinois Tech',
      location: 'Online',
      period: '2024 - 2025',
      status: 'certified',
      focus: ['MERN Stack', 'React.js', 'Node.js', 'MongoDB', 'RESTful APIs'],
      description: 'Comprehensive full-stack development program covering modern web technologies'
    },
    {
      degree: 'Master of IT (Enterprise Management)',
      institution: 'University of South Australia',
      location: 'Adelaide, South Australia',
      period: 'Completed',
      gpa: '5.65 / 7.0',
      status: 'completed',
      focus: ['Enterprise Systems', 'IT Management', 'Data Analytics', 'Project Management'],
      capstone: 'ELLIS - NLP Trend Detection for Digital Encyclopedia'
    },
    {
      degree: 'Bachelor of IT',
      institution: 'APJ Abdul Kalam Technological University',
      location: 'India',
      period: 'Completed',
      gpa: '7.74 / 10.0',
      status: 'completed',
      focus: ['Software Development', 'Data Structures', 'Algorithms', 'Database Systems']
    }
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'in-progress':
        return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-400/30">In Progress</Badge>;
      case 'certified':
        return <Badge className="bg-green-500/20 text-green-400 border-green-400/30">Certified</Badge>;
      case 'completed':
        return <Badge className="bg-blue-500/20 text-blue-400 border-blue-400/30">Completed</Badge>;
      default:
        return null;
    }
  };

  return (
    <section id="education" className="py-24 px-6 bg-[#0F1A2E]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            <span className="gradient-text">Education</span> & Certifications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Continuous learning journey from foundational IT education to cutting-edge AI specialization
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <Card
              key={index}
              className={`bg-[#1E293B] border-[#334155] p-6 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/20 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-[#F8FAFC] mb-2">{edu.degree}</h3>
                    <div className="flex items-center gap-2 text-[#00D9FF] font-semibold mb-2">
                      <GraduationCap size={18} />
                      <span>{edu.institution}</span>
                    </div>
                  </div>
                  {getStatusBadge(edu.status)}
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-4 text-sm text-[#94A3B8]">
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {/* GPA if available */}
                {edu.gpa && (
                  <div className="flex items-center gap-2 text-[#00D9FF]">
                    <Award size={16} />
                    <span className="font-semibold">GPA: {edu.gpa}</span>
                  </div>
                )}

                {/* Description */}
                {edu.description && (
                  <p className="text-[#94A3B8] text-sm leading-relaxed">{edu.description}</p>
                )}

                {/* Focus Areas */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-[#00D9FF]">Focus Areas:</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.focus.map((area, idx) => (
                      <Badge
                        key={idx}
                        className="bg-[#0F1A2E] text-[#F8FAFC] border border-[#334155] text-xs"
                      >
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Capstone if available */}
                {edu.capstone && (
                  <div className="pt-2 border-t border-[#334155]">
                    <p className="text-xs text-[#64748B]">
                      <span className="text-[#00D9FF] font-semibold">Capstone Project:</span> {edu.capstone}
                    </p>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;