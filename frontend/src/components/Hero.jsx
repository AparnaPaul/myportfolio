import React from 'react';
import { Button } from './ui/button';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

const Hero = ({ isVisible }) => {
  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20"
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-[#00D9FF]/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#FF6B6B]/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-6 z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className={`space-y-6 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
            <div className="inline-block">
              <span className="text-[#00D9FF] font-semibold text-lg">Hi, I'm</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-[#F8FAFC] leading-tight">
              Aparna Paul
            </h1>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#64748B]">
              AI Engineer & Full-Stack Developer
            </h2>
            <p className="text-lg text-[#94A3B8] max-w-xl leading-relaxed">
              Building intelligent solutions with AI agents, automation, and full-stack development. 
              Specializing in transforming complex problems into elegant, scalable applications.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                onClick={(e) => scrollToSection(e, '#projects')}
                className="bg-[#00D9FF] hover:bg-[#00B8D9] text-[#0A192F] font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/30"
              >
                View Projects
              </Button>
              <Button
                onClick={(e) => scrollToSection(e, '#contact')}
                variant="outline"
                className="border-2 border-[#00D9FF] text-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#0A192F] font-semibold text-lg px-8 py-6 transition-all duration-300 hover:scale-105"
              >
                Contact Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 pt-6">
              <a
                href="https://www.linkedin.com/in/aparna--paul"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#64748B] hover:text-[#00D9FF] transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={28} />
              </a>
              <a
                href="https://github.com/AparnaPaul"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#64748B] hover:text-[#00D9FF] transition-all duration-300 hover:scale-110"
              >
                <Github size={28} />
              </a>
              <a
                href="mailto:aparnapaul55@gmail.com"
                className="text-[#64748B] hover:text-[#00D9FF] transition-all duration-300 hover:scale-110"
              >
                <Mail size={28} />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className={`flex justify-center ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-[#00D9FF] shadow-2xl shadow-[#00D9FF]/30 hover:scale-105 transition-transform duration-500">
                <img
                  src="https://customer-assets.emergentagent.com/job_aparna-portfolio/artifacts/ozn3c1g7_image.png"
                  alt="Aparna Paul"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = 'https://ui-avatars.com/api/?name=Aparna+Paul&size=320&background=00D9FF&color=0A192F&bold=true&font-size=0.4';
                  }}
                />
              </div>
              {/* Decorative ring */}
              <div className="absolute -inset-4 border-2 border-[#00D9FF]/30 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="text-[#00D9FF]" size={32} />
        </div>
      </div>
    </section>
  );
};

export default Hero;