import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import CurrentlyLearning from '../components/CurrentlyLearning';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Home = () => {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => observer.observe(section));

    return () => sections.forEach(section => observer.unobserve(section));
  }, []);

  return (
    <div className="min-h-screen bg-[#0A192F]">
      <Header />
      <main>
        <Hero isVisible={isVisible.hero} />
        <About isVisible={isVisible.about} />
        <Skills isVisible={isVisible.skills} />
        <Projects isVisible={isVisible.projects} />
        <Experience isVisible={isVisible.experience} />
        <Education isVisible={isVisible.education} />
        <CurrentlyLearning isVisible={isVisible.learning} />
        <Contact isVisible={isVisible.contact} />
      </main>
      <Footer />
    </div>
  );
};

export default Home;