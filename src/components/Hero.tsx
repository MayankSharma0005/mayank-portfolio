import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import './Hero.css';

const GithubIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Hero: React.FC = () => {
  const titles = [
    ' Full Stack Developer',
    ' Java Backend Developer',
    ' React & Frontend Specialist',
    ' CSE Student at ABESIT',
  ];
  
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const pauseTime = 1500;

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const fullText = titles[titleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, deletingSpeed);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), pauseTime);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="ambient-glow hero-glow-1"></div>
      <div className="ambient-glow hero-glow-2"></div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-badge reveal">
            <span className="badge-glow"></span>
            Available for Internships & Roles
          </div>
          
          <h1 className="hero-title reveal reveal-delay-1">
            Hi, I'm <span className="highlight">Mayank Sharma</span>
          </h1>
          
          <h2 className="hero-subtitle reveal reveal-delay-2">
            I am a &nbsp; <span className="typewriter">{currentText}</span><span className="cursor">|</span>
          </h2>
          
          <p className="hero-description reveal reveal-delay-3">
            I am a 4th-year B.Tech CSE student at ABESIT, specializing in building robust web applications. From designing responsive React front-ends to architecting structured Java back-ends, I bring ideas to life with clean code and high performance.
          </p>
          
          <div className="hero-actions reveal reveal-delay-3">
            <button onClick={handleScrollToContact} className="btn btn-primary hero-btn">
              Get in Touch <ArrowRight size={18} />
            </button>
            <a 
              href="#contact" 
              className="btn btn-secondary hero-btn"
              onClick={(e) => {
                e.preventDefault();
                const about = document.getElementById('about');
                if (about) about.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Explore Portfolio
            </a>
          </div>

          <div className="hero-socials reveal reveal-delay-3">
            <a href="https://github.com/MayankSharma0005" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
              <GithubIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mayanksharma2141" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <LinkedinIcon size={20} />
            </a>
            <a href="mailto:sharmamayank4463@gmail.com.com" className="social-icon-btn" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="hero-graphic reveal">
          <div className="graphic-backdrop"></div>
          <div className="graphic-circle">
            <div className="code-block-hero">
              <span className="code-line"><span className="code-keyword">const</span> developer = &#123;</span>
              <span className="code-line indent-1">name: <span className="code-string">'Mayank Sharma'</span>,</span>
              <span className="code-line indent-1">role: <span className="code-string">' Full Stack Developer'</span>,</span>
              <span className="code-line indent-1">skills: [</span>
              <span className="code-line indent-2"><span className="code-string">'React'</span>, <span className="code-string">'TypeScript'</span>,</span>
              <span className="code-line indent-2"><span className="code-string">'Java'</span>, <span className="code-string">'Spring Boot'</span></span>
              <span className="code-line indent-1">],</span>
              <span className="code-line indent-1">passionate: <span className="code-boolean">true</span></span>
              <span className="code-line">&#125;;</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </div>
    </section>
  );
};
