import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Contact = ({ isVisible }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: 'Validation Error',
        description: 'Please fill in all fields',
        variant: 'destructive'
      });
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: 'Invalid Email',
        description: 'Please enter a valid email address',
        variant: 'destructive'
      });
      setIsSubmitting(false);
      return;
    }

    // Submit to backend
    try {
      const response = await axios.post(`${BACKEND_URL}/api/contact`, formData);
      
      if (response.data.success) {
        toast({
          title: 'Message Sent!',
          description: response.data.message,
          className: 'bg-green-500/20 border-green-500/30 text-green-400'
        });
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      
      // Handle different error response formats
      let errorMessage = 'Failed to send message. Please try again.';
      
      if (error.response?.data) {
        const errorData = error.response.data;
        
        // Handle FastAPI validation errors (array format)
        if (Array.isArray(errorData.detail)) {
          errorMessage = errorData.detail.map(err => err.msg || err.message).join(', ');
        }
        // Handle single error string
        else if (typeof errorData.detail === 'string') {
          errorMessage = errorData.detail;
        }
        // Handle object with message property
        else if (errorData.message) {
          errorMessage = errorData.message;
        }
        // Handle validation error object
        else if (errorData.detail && typeof errorData.detail === 'object') {
          errorMessage = JSON.stringify(errorData.detail);
        }
      }
      
      toast({
        title: 'Error',
        description: errorMessage,
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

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
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#00D9FF] to-[#00B8D9] mx-auto mb-6"></div>
          <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto">
            Let's collaborate on your next project. I'm always open to discussing new opportunities and innovative ideas.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact Info - 2 columns */}
          <div className="md:col-span-2 space-y-6">
            <div className={`${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: '0.1s' }}>
              <h3 className="text-2xl font-bold text-[#F8FAFC] mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card
                      key={index}
                      className="bg-[#1E293B] border-[#334155] p-4 hover:border-[#00D9FF] transition-all duration-300 hover:scale-105"
                    >
                      {info.href ? (
                        <a
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-4 group"
                        >
                          <div className="w-10 h-10 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#00D9FF]/20 transition-colors">
                            <Icon className="text-[#00D9FF]" size={20} />
                          </div>
                          <div>
                            <p className="text-xs text-[#64748B]">{info.label}</p>
                            <p className="text-[#F8FAFC] font-medium group-hover:text-[#00D9FF] transition-colors">
                              {info.value}
                            </p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 bg-[#00D9FF]/10 rounded-lg flex items-center justify-center shrink-0">
                            <Icon className="text-[#00D9FF]" size={20} />
                          </div>
                          <div>
                            <p className="text-xs text-[#64748B]">{info.label}</p>
                            <p className="text-[#F8FAFC] font-medium">{info.value}</p>
                          </div>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact Form - 3 columns */}
          <div className="md:col-span-3">
            <Card
              className={`bg-[#1E293B] border-[#334155] p-8 hover:border-[#00D9FF] transition-all duration-300 ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: '0.2s' }}
            >
              <h3 className="text-2xl font-bold text-[#F8FAFC] mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-[#F8FAFC]">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="bg-[#0F1A2E] border-[#334155] text-[#F8FAFC] focus:border-[#00D9FF] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#F8FAFC]">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    className="bg-[#0F1A2E] border-[#334155] text-[#F8FAFC] focus:border-[#00D9FF] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-[#F8FAFC]">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or just say hi!"
                    rows={6}
                    className="bg-[#0F1A2E] border-[#334155] text-[#F8FAFC] focus:border-[#00D9FF] transition-colors resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#00D9FF] hover:bg-[#00B8D9] text-[#0A192F] font-semibold text-lg py-6 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-[#00D9FF]/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span>Sending...</span>
                  ) : (
                    <>
                      <Send size={20} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;