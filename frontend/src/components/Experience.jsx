import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const Experience = ({ isVisible }) => {
  const experiences = [
    {
      title: 'Software Developer',
      company: 'IBS Software',
      location: 'India',
      period: 'June 2019 - May 2021',
      type: 'Full-time',
      achievements: [
        'Led Flutter-based modernization of crew management system, improving usability by 35%',
        'Optimized API performance, achieving 20% faster load times through efficient data handling',
        'Collaborated cross-functionally with aviation experts to deliver high-quality solutions',
        'Implemented robust testing strategies ensuring 99%+ system reliability'
      ],
      technologies: ['Flutter', 'API Optimization', 'Cross-functional Collaboration', 'Aviation Systems']
    },
    {
      title: 'Console Operator',
      company: 'On the Run SA',
      location: 'Adelaide, South Australia',
      period: 'May 2022 - Present',
      type: 'Part-time',
      achievements: [
        'Earned 2x Golden Star Recognition for exceptional customer service',
        'Managed technical troubleshooting in fast-paced retail environment',
        'Demonstrated strong problem-solving and communication skills',
        'Maintained high performance standards during academic pursuits'
      ],
      technologies: ['Customer Service', 'Technical Troubleshooting', 'Time Management']
    }
  ];

  return (
    <section id="experience" className="py-24 px-6 bg-[#0A192F]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Professional journey spanning software development, technical operations, and customer excellence
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-[#334155]"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#00D9FF] rounded-full border-4 border-[#0A192F] z-10"></div>

                {/* Content Card */}
                <div className={`md:w-[calc(50%-2rem)] ${index % 2 === 0 ? 'md:ml-auto md:pl-12' : 'md:mr-auto md:pr-12'}`}>
                  <Card className="bg-[#1E293B] border-[#334155] p-6 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/20">
                    <div className="space-y-4">
                      {/* Header */}
                      <div>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <h3 className="text-2xl font-bold text-[#F8FAFC]">{exp.title}</h3>
                          <Badge className="bg-[#00D9FF]/20 text-[#00D9FF] border-[#00D9FF]/30 shrink-0">
                            {exp.type}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-[#00D9FF] font-semibold text-lg mb-3">
                          <Briefcase size={18} />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-[#94A3B8]">
                          <div className="flex items-center gap-1">
                            <MapPin size={14} />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-[#00D9FF]">Key Achievements:</p>
                        <ul className="space-y-2">
                          {exp.achievements.map((achievement, idx) => (
                            <li key={idx} className="text-[#94A3B8] flex items-start gap-2">
                              <span className="text-[#00D9FF] mt-1.5 shrink-0">▸</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies */}
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-[#00D9FF]">Skills & Technologies:</p>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, idx) => (
                            <Badge
                              key={idx}
                              className="bg-[#0F1A2E] text-[#F8FAFC] border border-[#334155] text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;