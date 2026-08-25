import React, { useState } from 'react';
import { 
  Brain, 
  ClipboardCheck, 
  TrendingUp, 
  Headphones, 
  Target, 
  Sparkles,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { CORE_PILLARS } from '../data/academyData';

const iconMap = {
  Brain,
  ClipboardCheck,
  TrendingUp,
  Headphones,
  Target
};

const CorePillars = () => {
  const [selectedPillar, setSelectedPillar] = useState(null);

  return (
    <section id="pillars" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge gold">
            <Sparkles size={13} />
            <span>OUR 5 PILLARS OF EXCELLENCE</span>
          </div>
          <h2 className="section-title">
            The AK Biology <span className="text-gold-gradient">Advantage</span>
          </h2>
          <p className="section-subtitle">
            Every lecture, assessment, and doubt session is engineered to turn complex biological phenomena into clear, memorable, and high-scoring knowledge.
          </p>
        </div>

        {/* 5 Pillars Grid */}
        <div className="pillars-grid">
          {CORE_PILLARS.map((pillar) => {
            const IconComponent = iconMap[pillar.icon] || Brain;
            const isSelected = selectedPillar === pillar.id;

            return (
              <div
                key={pillar.id}
                className={`pillar-card glass-card ${pillar.accentColor === 'emerald' ? 'emerald' : 'gold'}`}
                onClick={() => setSelectedPillar(isSelected ? null : pillar.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="pillar-icon-box">
                  <IconComponent size={26} />
                </div>

                <div className="pillar-tag">{pillar.tag}</div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-description">{pillar.description}</p>

                {/* Additional Insight on Click */}
                {isSelected && (
                  <div
                    style={{
                      background: 'rgba(7, 18, 32, 0.85)',
                      padding: '0.85rem',
                      borderRadius: '10px',
                      marginBottom: '1rem',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      fontSize: '0.85rem',
                      color: '#E2E8F0',
                      animation: 'fadeIn 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#34D399', fontWeight: 700, marginBottom: '0.25rem' }}>
                      <CheckCircle2 size={14} /> Methodology Note:
                    </div>
                    {pillar.details}
                  </div>
                )}

                <div className="pillar-footer-stat">
                  <span className="pillar-stat-val">{pillar.stat}</span>
                  <span className="pillar-stat-lbl">{pillar.statLabel}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CorePillars;
