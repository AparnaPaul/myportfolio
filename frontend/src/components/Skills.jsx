import React from 'react';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card } from './ui/card';

const Skills = ({ isVisible }) => {
  const skillCategories = [
    {
      category: 'AI & Emerging Tech',
      skills: [
        'Prompt Engineering',
        'RAG (Retrieval-Augmented Generation)',
        'Agentic AI',
        'NLP',
        'AI Automation',
        'Python'
      ],
      color: 'bg-[#00D9FF]'
    },
    {
      category: 'Frontend',
      skills: [
        'React.js',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Bootstrap',
        'Redux'
      ],
      color: 'bg-[#FF6B6B]'
    },
    {
      category: 'Backend',
      skills: [
        'Node.js',
        'Express.js',
        'RESTful APIs',
        'JWT',
        'FastAPI'
      ],
      color: 'bg-[#00D9FF]'
    },
    {
      category: 'Database & Cloud',
      skills: [
        'MongoDB',
        'Cloudinary',
        'Vercel',
        'GitHub Actions (CI/CD)'
      ],
      color: 'bg-[#FF6B6B]'
    },
    {
      category: 'Tools & Methods',
      skills: [
        'Git',
        'Postman',
        'Agile/Scrum',
        'Stakeholder Collaboration',
        'Documentation'
      ],
      color: 'bg-[#00D9FF]'
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-[#0A192F]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            A comprehensive toolkit spanning AI engineering, full-stack development, and modern DevOps practices
          </p>
        </div>

        {/* Desktop View - Cards */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, catIndex) => (
            <Card
              key={catIndex}
              className={`bg-[#1E293B] border-[#334155] p-6 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${catIndex * 0.1}s` }}
            >
              <h3 className="text-xl font-semibold text-[#F8FAFC] mb-4 pb-3 border-b border-[#334155]">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <Badge
                    key={skillIndex}
                    className="bg-[#0F1A2E] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#0A192F] border border-[#00D9FF]/30 transition-all duration-300 cursor-default px-3 py-1 text-sm"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Mobile View - Tabs */}
        <div className="md:hidden">
          <Tabs defaultValue="0" className="w-full">
            <TabsList className="w-full grid grid-cols-2 bg-[#1E293B] mb-8">
              {skillCategories.slice(0, 4).map((category, index) => (
                <TabsTrigger
                  key={index}
                  value={String(index)}
                  className="data-[state=active]:bg-[#00D9FF] data-[state=active]:text-[#0A192F] text-[#94A3B8] text-xs"
                >
                  {category.category.split(' ')[0]}
                </TabsTrigger>
              ))}
            </TabsList>
            {skillCategories.map((category, catIndex) => (
              <TabsContent key={catIndex} value={String(catIndex)} className="space-y-4">
                <h3 className="text-xl font-semibold text-[#F8FAFC] mb-4">{category.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      className="bg-[#0F1A2E] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#0A192F] border border-[#00D9FF]/30 transition-all duration-300 cursor-default px-3 py-1 text-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default Skills;