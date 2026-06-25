import React from 'react';
import { GraduationCap, Award, BookOpen, Calendar } from 'lucide-react';
import './About.css';

export const About: React.FC = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            My journey, academic foundation, and motivation in technology.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-bio reveal reveal-delay-1">
            <h3 className="about-heading">Who I Am</h3>
            <p className="about-text">
              I am a passionate <strong>Full Stack Developer</strong> currently in my <strong>4th year of B.Tech in Computer Science and Engineering</strong> at <strong>ABESIT (ABES Institute of Technology, Ghaziabad)</strong>.
            </p>
            <p className="about-text">
              My engineering journey is driven by a deep curiosity about how systems function end-to-end. I thrive at the intersection of logical backend architecture and beautiful, user-focused frontends. I have developed dynamic, responsive systems like <em>Estate Xplorer</em> and healthcare solution <em>AyurSutra</em>.
            </p>
            <p className="about-text">
              I have hands-on experience in Java development and React, enabling me to build highly modular backend APIs and reactive client interfaces. I'm always eager to learn, adapt, and build software that makes a real-world impact.
            </p>
            
            <div className="about-stats">
              <div className="stat-card glass-panel">
                <span className="stat-num">4+</span>
                <span className="stat-label">Major Projects</span>
              </div>
              <div className="stat-card glass-panel">
                <span className="stat-num">8.2+</span>
                <span className="stat-label">CGPA</span>
              </div>
              <div className="stat-card glass-panel">
                <span className="stat-num">500+</span>
                <span className="stat-label">DSA Solved</span>
              </div>
            </div>
          </div>

          <div className="about-education reveal reveal-delay-2">
            <h3 className="about-heading">Education Timeline</h3>
            <div className="timeline">
              <div className="timeline-item glass-panel">
                <div className="timeline-icon">
                  <GraduationCap size={20} />
                </div>
                <div className="timeline-date">
                  <Calendar size={14} /> 2026 - Present
                </div>
                <h4 className="timeline-title">B.Tech - Computer Science & Engineering</h4>
                <p className="timeline-institution">ABES Institute of Technology (ABESIT), Ghaziabad</p>
                <p className="timeline-desc">
                  Focused on Core CS subjects: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, and Full Stack Web Architectures.
                </p>
              </div>

              <div className="timeline-item glass-panel">
                <div className="timeline-icon"> 
                  <BookOpen size={20} />
                </div>
                <div className="timeline-date">
                  <Calendar size={14} /> 2023
                </div>
                <h4 className="timeline-title">C.S.H.P Public School (XII) - 88.6%</h4>
                <p className="timeline-institution">CBSE Board</p>
                <p className="timeline-desc">
                  Specialized in Physics, Chemistry, and Mathematics (PCM) with Computer Science.
                </p>
              </div>

              <div className="timeline-item glass-panel">
                <div className="timeline-icon">
                  <Award size={20} /> 
                </div>
                <div className="timeline-date">
                  <Calendar size={14} /> 2021
                </div>
                <h4 className="timeline-title">C.S.H.P Public School (X) - 88.6%</h4>
                <p className="timeline-institution">CBSE Board</p>
                <p className="timeline-desc">
                  Foundation studies in Science, Mathematics, and Computer Applications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
