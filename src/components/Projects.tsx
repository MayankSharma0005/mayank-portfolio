import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import './Projects.css';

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

export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  highlights: string;
}

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const projectsList: Project[] = [
    {
      id: 'estate-xplorer',
      title: 'Estate Xplorer',
      shortDescription: 'A premium real-time real estate discovery and listing platform.',
      longDescription: 'Estate Xplorer is a modern property search application designed to streamline real estate hunting. It offers deep filtering options, interactive property layouts, and user dashboard areas for managing listings. It incorporates high-fidelity designs, map pins, and saved searches.',
      techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Vanilla CSS'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://estate-xplorer.example.com',
      features: [
        'Interactive grid card views for searching properties',
        'Complex filter systems (price range, location, rooms, property type)',
        'User dashboard for listing own properties with file upload',
        'Saved searches and heart icon for list bookmarking',
        'Responsive mobile-first layouts with custom CSS variables'
      ],
      highlights: 'Implements full JWT authentication, image uploads, and responsive layouts.'
    },
    {
      id: 'ayursutra',
      title: 'AyurSutra',
      shortDescription: 'A wellness recommendation platform based on traditional Ayurvedic principles.',
      longDescription: 'AyurSutra leverages Java Spring Boot and React to help users identify their Ayurvedic body types (Doshas) and get personalized health, dietary, and herbal recommendations. It features detailed herb directories and interactive body constitution quizzes.',
      techStack: ['React', 'Java', 'Spring Boot', 'MySQL', 'Hibernate', 'REST API'],
      githubUrl: 'https://github',
      liveUrl: 'https://ayursutra.example.com',
      features: [
        'Personalized diagnostic quiz to determine Vata, Pitta, Kapha distribution',
        'Comprehensive database of 100+ Ayurvedic herbs with search, filter, and botanical names',
        'Secure Spring Security authentication for profile dashboards',
        'Weekly diet planner & recipe suggestions aligned with diagnostic quiz results'
      ],
      highlights: 'Built with microservices backend using Spring Boot, Hibernate ORM, and React dynamic forms.'
    },
    {
      id: 'chatconnect',
      title: 'ChatConnect WebSocket App',
      shortDescription: 'Real-time collaborative workspace chat with channel organization.',
      longDescription: 'ChatConnect is a real-time messaging application designed for teams. Combining Spring Boot WebSockets with a React front-end, it offers seamless messaging, channels creation, offline status indicator, and profile customizability.',
      techStack: ['React', 'Java', 'Spring Boot', 'WebSockets', 'PostgreSQL', 'Redux Toolkit'],
      githubUrl: 'https://github.com',
      features: [
        'Bi-directional messaging with STOMP protocol over WebSockets',
        'Group channel threads and individual private messaging (DMs)',
        'Active status indicators showing who is online/offline',
        'Rich messages supporting markdown formatting and emojis'
      ],
      highlights: 'Utilizes Redis message broker for low latency chat distribution and WebSocket state scaling.'
    },
    {
      id: 'portfolio-v2',
      title: 'Aesthetic Portfolio Website',
      shortDescription: 'High-performance interactive developer portfolio using React & TS.',
      longDescription: 'This portfolio website was designed from scratch to deliver a premium user experience. Utilizes React, TypeScript, and custom CSS variables to handle layouts, responsive navbar, and beautiful scroll reveal triggers.',
      techStack: ['React', 'TypeScript', 'Vite', 'Vanilla CSS', 'Intersection Observer'],
      githubUrl: 'https://github.com',
      liveUrl: 'https://mayanksharma.dev',
      features: [
        'Dark/Light theme toggle with automatic OS preference detection',
        'Intersection Observer reveal system for elements scrolling',
        'Modular, accessible components with zero external layout frameworks',
        'Contact form with client-side validation and toast notifications'
      ],
      highlights: 'Engineered for 100/100 Lighthouse performance score with minimal bundle sizes.'
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            A curated showcase of applications I have built, reflecting my engineering journey.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projectsList.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card glass-panel reveal"
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Project Card Header Visual */}
              <div className="project-card-visual">
                <div className="visual-overlay"></div>
                <div className="visual-code-icon">
                  <span className="visual-tag">&lt; /&gt;</span>
                </div>
              </div>

              {/* Project Details */}
              <div className="project-info-card">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.shortDescription}</p>
                
                <div className="project-card-tech">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="tech-tag-more">+{project.techStack.length - 4} more</span>
                  )}
                </div>

                <div className="project-card-footer">
                  <button 
                    onClick={() => onSelectProject(project)} 
                    className="btn-card-details"
                  >
                    View Case Study <ArrowUpRight size={16} />
                  </button>

                  <div className="project-card-links">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="card-link" aria-label="GitHub Repository">
                        <GithubIcon size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="card-link" aria-label="Live Demo">
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};