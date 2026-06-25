import React, { useState } from 'react';
import { ShieldCheck, Server, Layout, Cpu } from 'lucide-react';
import './Skills.css';

interface Skill {
  name: string;
  level: number; // percentage
  category: 'frontend' | 'backend' | 'languages-tools';
  iconName: string;
}

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'frontend' | 'backend' | 'languages-tools'>('all');

  const skills: Skill[] = [
    // Languages & Tools
    { name: 'Java', level: 75, category: 'languages-tools', iconName: 'java' },
    { name: 'JavaScript', level: 90, category: 'frontend', iconName: 'js' },
    { name: 'TypeScript', level: 80, category: 'frontend', iconName: 'ts' },
    { name: 'HTML5 / CSS3', level: 95, category: 'frontend', iconName: 'html' },
    { name: 'SQL / Databases', level: 78, category: 'backend', iconName: 'sql' },
    { name: 'Git & GitHub', level: 85, category: 'languages-tools', iconName: 'git' },
    
    // Frontend
    { name: 'React.js', level: 88, category: 'frontend', iconName: 'react' },
    { name: 'Redux Toolkit', level: 60, category: 'frontend', iconName: 'redux' },
    { name: 'Vanilla CSS / Animations', level: 52, category: 'frontend', iconName: 'css' },
    
    // Backend
    { name: 'REST APIs', level: 75, category: 'backend', iconName: 'api' },
    { name: 'Node.js & Express', level: 72, category: 'backend', iconName: 'node' },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'frontend':
        return <Layout size={18} className="skill-cat-icon" />;
      case 'backend':
        return <Server size={18} className="skill-cat-icon" />;
      case 'languages-tools':
        return <Cpu size={18} className="skill-cat-icon" />;
      default:
        return <ShieldCheck size={18} className="skill-cat-icon" />;
    }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="ambient-glow skills-glow"></div>
      
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            Technical competencies and programming languages that I specialize in.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="skills-tabs-container reveal reveal-delay-1">
          <div className="skills-tabs glass-panel">
            <button 
              className={`skills-tab ${activeCategory === 'all' ? 'active' : ''}`}
              onClick={() => setActiveCategory('all')}
            >
              All Skills
            </button>
            <button 
              className={`skills-tab ${activeCategory === 'frontend' ? 'active' : ''}`}
              onClick={() => setActiveCategory('frontend')}
            >
              Frontend
            </button>
            <button 
              className={`skills-tab ${activeCategory === 'backend' ? 'active' : ''}`}
              onClick={() => setActiveCategory('backend')}
            >
              Backend
            </button>
            <button 
              className={`skills-tab ${activeCategory === 'languages-tools' ? 'active' : ''}`}
              onClick={() => setActiveCategory('languages-tools')}
            >
              Languages & Tools
            </button>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skills.map((skill, index) => {
            // Determine if this skill should be visible based on the tab selection
            const isVisible = activeCategory === 'all' || skill.category === activeCategory;

            return (
              <div 
                key={skill.name} 
                className={`skill-card glass-panel reveal ${isVisible ? 'show' : 'hide'}`} 
                style={{ 
                  transitionDelay: `${index * 0.05}s`,
                  // Completely remove it from the layout if it isn't active
                  display: isVisible ? 'block' : 'none' 
                }}
              >
                <div className="skill-info">
                  <div className="skill-label-group">
                    {getCategoryIcon(skill.category)}
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-progress-track">
                  <div 
                    className="skill-progress-bar" 
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};