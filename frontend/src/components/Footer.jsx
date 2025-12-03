import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A192F] border-t border-[#334155] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text">Aparna Paul</h3>
            <p className="text-[#94A3B8] text-sm leading-relaxed">
              AI Engineer & Full-Stack Developer passionate about building intelligent solutions that make a difference.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#F8FAFC]">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector(`#${item.toLowerCase()}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-[#94A3B8] hover:text-[#00D9FF] transition-colors duration-300 text-sm"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#F8FAFC]">Let's Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/aparna--paul"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1E293B] rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all duration-300 hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/AparnaPaul"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-[#1E293B] rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all duration-300 hover:scale-110"
              >
                <Github size={20} />
              </a>
              <a
                href="mailto:aparnapaul55@gmail.com"
                className="w-10 h-10 bg-[#1E293B] rounded-lg flex items-center justify-center text-[#64748B] hover:text-[#00D9FF] hover:bg-[#00D9FF]/10 transition-all duration-300 hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-[#94A3B8] text-sm">
              Adelaide, South Australia
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#334155]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#64748B]">
            <p>
              © {currentYear} Aparna Paul. All rights reserved.
            </p>
            <p className="flex items-center gap-2">
              Built with <Heart size={16} className="text-[#FF6B6B]" /> using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;