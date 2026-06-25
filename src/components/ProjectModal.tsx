import React, { useEffect } from 'react';
import { X, ExternalLink, Check } from 'lucide-react';
import type { Project } from './Projects';
import './ProjectModal.css';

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

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  const handleOutsideClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOutsideClick}>
      <div className="modal-container glass-panel">
        {/* Header */}
        <div className="modal-header">
          <div className="modal-header-left">
            <h3 className="modal-title">{project.title}</h3>
          </div>
          <button onClick={onClose} className="modal-close-btn" aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="modal-content">
          <div className="modal-info-section">
            <h4 className="modal-section-title">Overview</h4>
            <p className="modal-description">{project.longDescription}</p>
          </div>

          <div className="modal-info-section">
            <h4 className="modal-section-title">Key Highlights</h4>
            <p className="modal-highlight-box">{project.highlights}</p>
          </div>

          <div className="modal-info-section">
            <h4 className="modal-section-title">Key Features</h4>
            <ul className="modal-features-list">
              {project.features.map((feature, idx) => (
                <li key={idx} className="modal-feature-item">
                  <span className="feature-icon"><Check size={14} /></span>
                  <span className="feature-text">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-info-section">
            <h4 className="modal-section-title">Technologies Used</h4>
            <div className="modal-tech-grid">
              {project.techStack.map((tech) => (
                <span key={tech} className="modal-tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="modal-footer">
          <div className="modal-links">
            {project.githubUrl && (
              <a 
                href={project.githubUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary modal-btn"
              >
                <GithubIcon size={18} /> Source Code
              </a>
            )}
            {project.liveUrl && (
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary modal-btn"
              >
                Live Demo <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};