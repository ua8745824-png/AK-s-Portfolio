import React from 'react';
import { Sparkles, ArrowRight, Dna, CheckCircle2, ShieldCheck, Microscope, Award } from 'lucide-react';
import { BRAND_DATA } from '../data/academyData';

const Hero = ({ onOpenAdmissionModal, onSelectClass }) => {
  const classesList = [
    { label: '9th Class', id: 'class-9' },
    { label: '10th Class', id: 'class-10' },
    { label: '11th Class (1st Year FSc)', id: 'class-11' },
    { label: '12th Class (2nd Year FSc)', id: 'class-12' }
  ];

  const handleClassClick = (classId) => {
    if (onSelectClass) onSelectClass(classId);
    const element = document.getElementById('courses');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWeekly = () => {
    const el = document.getElementById('weekly-plan');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Headline & Value Proposition */}
          <div className="hero-content">
            <div className="hero-tagline-top">
              <Sparkles size={14} color="#F7D070" />
              <span>{BRAND_DATA.taglineTop}</span>
            </div>

            <h1 className="hero-title">
              BIOLOGY
              <span className="hero-title-highlight">SIMPLIFIED. STRENGTHENED. SUCCESSFUL.</span>
            </h1>

            <p className="hero-description">
              Professional Biology Education tailored for Federal Board (FBISE) and Punjab Board students.
              We replace tedious memorization with crystal-clear conceptual models, step-by-step diagram drills, and proven exam techniques.
            </p>

            {/* Class Pill Selector */}
            <div className="hero-badge-classes">
              <span style={{ fontSize: '0.82rem', color: '#94A3B8', alignSelf: 'center', marginRight: '0.25rem' }}>
                Batches:
              </span>
              {classesList.map((c) => (
                <button
                  key={c.id}
                  className="class-pill highlight"
                  onClick={() => handleClassClick(c.id)}
                  title="Click to view syllabus"
                >
                  <Dna size={12} color="#10B981" />
                  <span>{c.label}</span>
                </button>
              ))}
            </div>

            {/* CTAs */}
            <div className="hero-cta-group">
              <button
                className="btn-primary"
                onClick={() => onOpenAdmissionModal()}
              >
                <Sparkles size={18} />
                <span>Book 2-Day Free Trial</span>
              </button>

              <button
                className="btn-secondary"
                onClick={scrollToWeekly}
              >
                <span>Explore 7-Day Plan</span>
                <ArrowRight size={17} />
              </button>
            </div>

            {/* Metric Highlights */}
            <div className="hero-stats-row">
              <div className="hero-stat-card">
                <div className="hero-stat-number">100%</div>
                <div className="hero-stat-label">Concept Clarity Focus</div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-number">120+</div>
                <div className="hero-stat-label">Weekly Assessments</div>
              </div>
              <div className="hero-stat-card">
                <div className="hero-stat-number">Taxila</div>
                <div className="hero-stat-label">Premier Bio Campus</div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Biology Visual & Signature Emblem Showcase */}
          <div className="hero-visual-wrapper">
            <div className="hero-visual-card animate-float">
              <div className="hero-visual-glow"></div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span className="section-badge gold" style={{ margin: 0 }}>
                  <Award size={13} />
                  <span>PREMIER METHODOLOGY</span>
                </span>
                <span style={{ fontSize: '0.8rem', color: '#34D399', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <ShieldCheck size={14} /> Board Verified
                </span>
              </div>

              {/* Dynamic Biology Vector Illustration */}
              <div className="hero-dna-svg-container">
                <svg viewBox="0 0 320 220" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="cellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#064E3B" stopOpacity="0.9" />
                    </linearGradient>
                    <linearGradient id="nucleusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#B45309" />
                    </linearGradient>
                    <filter id="cellGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="8" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Cellular Membrane Outer Circle */}
                  <circle cx="210" cy="110" r="75" fill="url(#cellGrad)" stroke="#34D399" strokeWidth="2.5" filter="url(#cellGlow)" opacity="0.85" />
                  
                  {/* Nucleus & Genetic Center */}
                  <circle cx="210" cy="110" r="32" fill="url(#nucleusGrad)" stroke="#FDE68A" strokeWidth="2" />
                  <circle cx="205" cy="105" r="12" fill="#78350F" opacity="0.6" />
                  
                  {/* Mitochondria & Organelles */}
                  <ellipse cx="165" cy="85" rx="14" ry="7" fill="#F87171" transform="rotate(-25 165 85)" opacity="0.9" />
                  <path d="M 155 85 Q 165 80 175 85" stroke="#FFF" strokeWidth="1" fill="none" />
                  
                  <ellipse cx="255" cy="135" rx="12" ry="6" fill="#60A5FA" transform="rotate(35 255 135)" opacity="0.9" />
                  
                  {/* Microscope / DNA Strands in Foreground */}
                  <path d="M 40 180 L 100 60 Q 120 40 140 70 L 80 190 Z" fill="rgba(229, 169, 60, 0.15)" stroke="#E5A93C" strokeWidth="2" />
                  <circle cx="95" cy="70" r="16" stroke="#FDE68A" strokeWidth="3" fill="#0B192C" />
                  <line x1="95" y1="70" x2="135" y2="130" stroke="#E5A93C" strokeWidth="4" strokeLinecap="round" />
                  
                  {/* Floating DNA Helices */}
                  <path d="M 50 40 Q 70 80 50 120 T 50 200" stroke="#34D399" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M 80 40 Q 60 80 80 120 T 80 200" stroke="#E5A93C" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <line x1="53" y1="60" x2="77" y2="60" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                  <line x1="58" y1="100" x2="72" y2="100" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                  <line x1="53" y1="140" x2="77" y2="140" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                  <line x1="58" y1="180" x2="72" y2="180" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.7" />
                </svg>
              </div>

              {/* Motto Ribbon */}
              <div style={{ textAlign: 'center', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem' }}>
                <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#FFFFFF', letterSpacing: '0.04em' }}>
                  UNDERSTAND <span style={{ color: '#10B981' }}>•</span> PRACTICE <span style={{ color: '#E5A93C' }}>•</span> MASTER
                </div>
                <div style={{ fontSize: '0.78rem', color: '#94A3B8', marginTop: '0.2rem' }}>
                  "{BRAND_DATA.slogan}"
                </div>
              </div>

              {/* Floating Badge */}
              <div className="hero-badge-floating">
                <div className="floating-icon-emerald">
                  <Microscope size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#FFFFFF' }}>
                    Visual Biology Lab
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#34D399' }}>
                    Anatomy & Diagram Mastery
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
