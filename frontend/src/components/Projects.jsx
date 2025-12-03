import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ExternalLink, Github, Clock } from 'lucide-react';

const Projects = ({ isVisible }) => {
  const projects = [
    {
      title: 'Christian Music Band Website',
      description: 'Fully responsive website for a Christian music band featuring event listings, media gallery, and contact features. Built with modern web technologies for optimal performance.',
      techStack: ['React.js', 'Tailwind CSS', 'JavaScript', 'Responsive Design'],
      liveUrl: 'https://www.masterplan.band',
      githubUrl: 'https://github.com/AparnaPaul/app.git',
      status: 'live',
      gradient: 'from-[#00D9FF]/20 to-[#0A192F]'
    },
    {
      title: 'E-Commerce Platform',
      description: 'Secure, scalable e-commerce application with Stripe payment integration, JWT authentication, admin dashboard for analytics, and automated email notifications. Full MERN stack implementation.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Stripe API', 'Redux', 'Cloudinary'],
      liveUrl: 'https://mernify-frontend-new.vercel.app/',
      githubUrl: 'https://github.com/AparnaPaul/MernifyFrontendNew.git',
      status: 'live',
      features: ['User Authentication', 'Payment Processing', 'Order Management', 'Admin Dashboard'],
      gradient: 'from-[#FF6B6B]/20 to-[#0A192F]'
    },
    {
      title: 'AI Agent & Automation Suite',
      description: 'Building autonomous AI employees and automation workflows using Prompt Engineering, RAG, and agentic AI techniques to automate complex business processes.',
      techStack: ['Python', 'NLP', 'Generative AI', 'RAG', 'AI Agents'],
      status: 'in-progress',
      gradient: 'from-[#00D9FF]/20 to-[#0A192F]',
      note: 'Portfolio of AI-driven projects aligned with modern automation practices'
    },
    {
      title: 'ELLIS - NLP Trend Detection',
      description: 'NLP-powered trend detection solution for digital encyclopedia, featuring content management system and data-driven insights. Academic capstone project.',
      techStack: ['Python', 'NLP', 'Data Analytics', 'Machine Learning'],
      status: 'completed',
      gradient: 'from-[#FF6B6B]/20 to-[#0A192F]',
      note: 'University of South Australia Capstone Project'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-[#0F1A2E]">
      <div className="max-w-7xl mx-auto">
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F8FAFC] mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            A showcase of my work spanning full-stack development, AI engineering, and innovative solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className={`bg-[#1E293B] border-[#334155] overflow-hidden hover:border-[#00D9FF] transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#00D9FF]/20 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Gradient Header */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>

              <div className="p-6 space-y-4">
                {/* Title and Status */}
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-2xl font-bold text-[#F8FAFC]">{project.title}</h3>
                  {project.status === 'live' && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-400/30 shrink-0">
                      LIVE
                    </Badge>
                  )}
                  {project.status === 'in-progress' && (
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-400/30 shrink-0 flex items-center gap-1">
                      <Clock size={12} />
                      In Progress
                    </Badge>
                  )}
                  {project.status === 'completed' && (
                    <Badge className="bg-blue-500/20 text-blue-400 border-blue-400/30 shrink-0">
                      Completed
                    </Badge>
                  )}
                </div>

                {/* Description */}
                <p className="text-[#94A3B8] leading-relaxed">{project.description}</p>

                {/* Features (if available) */}
                {project.features && (
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-[#00D9FF]">Key Features:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="border-[#334155] text-[#94A3B8] text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-[#00D9FF]">Tech Stack:</p>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <Badge
                        key={idx}
                        className="bg-[#0F1A2E] text-[#F8FAFC] border border-[#334155] hover:border-[#00D9FF] transition-colors text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Note (if available) */}
                {project.note && (
                  <p className="text-sm text-[#64748B] italic">{project.note}</p>
                )}

                {/* Action Buttons */}
                <div className="flex gap-3 pt-2">
                  {project.liveUrl && (
                    <Button
                      asChild
                      className="bg-[#00D9FF] hover:bg-[#00B8D9] text-[#0A192F] flex-1 transition-all duration-300 hover:scale-105"
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} className="mr-2" />
                        View Live
                      </a>
                    </Button>
                  )}
                  {project.githubUrl && (
                    <Button
                      asChild
                      variant="outline"
                      className="border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#0A192F] flex-1 transition-all duration-300 hover:scale-105"
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        View Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;