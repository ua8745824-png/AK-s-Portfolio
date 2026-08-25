import React, { useState } from 'react';
import { Microscope, Sparkles, CheckCircle2, Award, BookOpen, AlertCircle } from 'lucide-react';
import { CELL_ORGANELLES } from '../data/academyData';

const InteractiveCellLab = () => {
  const [selectedOrganelleId, setSelectedOrganelleId] = useState(CELL_ORGANELLES[0].id);

  const activeOrganelle = CELL_ORGANELLES.find((o) => o.id === selectedOrganelleId) || CELL_ORGANELLES[0];

  return (
    <section id="cell-lab" className="section" style={{ background: 'radial-gradient(ellipse at 80% 20%, rgba(16, 185, 129, 0.08) 0%, transparent 60%)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Microscope size={13} />
            <span>INTERACTIVE CELL BIOLOGY LAB</span>
          </div>
          <h2 className="section-title">
            Explore Cellular <span className="text-emerald-gradient">Micro-Structures</span>
          </h2>
          <p className="section-subtitle">
            Biology comes alive when visualized. Click on any organelle below to inspect its molecular mechanics, physiological role, and high-yield board exam tips.
          </p>
        </div>

        <div className="lab-container">
          {/* Left Column: Organelle Quick List */}
          <div className="organelle-list">
            {CELL_ORGANELLES.map((org) => {
              const isActive = selectedOrganelleId === org.id;

              return (
                <div
                  key={org.id}
                  className={`organelle-card-item ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedOrganelleId(org.id)}
                >
                  <div className="organelle-symbol">{org.symbol}</div>
                  <div className="organelle-info">
                    <div className="organelle-name">{org.name}</div>
                    <div className="organelle-tagline">{org.tagline}</div>
                  </div>
                  {isActive && (
                    <span style={{ color: '#10B981', fontSize: '0.8rem', fontWeight: 700 }}>
                      INSPECTING →
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Detailed Scientific Spec Sheet */}
          <div className="lab-detail-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="section-badge gold" style={{ margin: 0, padding: '0.25rem 0.8rem' }}>
                ORGANELLE DOSSIER
              </span>
              <span style={{ fontSize: '1.8rem' }}>{activeOrganelle.symbol}</span>
            </div>

            <h3 className="lab-panel-title">
              {activeOrganelle.name}
            </h3>
            <div style={{ color: '#F7D070', fontSize: '0.9rem', fontWeight: 600, marginBottom: '1rem' }}>
              {activeOrganelle.tagline}
            </div>

            <p className="lab-panel-role">{activeOrganelle.role}</p>

            {/* Board Exam High-Yield Tip */}
            <div className="lab-exam-tip-box">
              <div className="lab-exam-tip-header">
                <Award size={15} />
                <span>Board Exam High-Yield Tip</span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#FEF3C7', lineHeight: 1.5 }}>
                {activeOrganelle.boardExamTip}
              </div>
            </div>

            {/* Key Facts List */}
            <div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <BookOpen size={16} color="#10B981" />
                <span>Must-Know Molecular Facts</span>
              </div>
              <ul className="lab-keyfacts-list">
                {activeOrganelle.keyFacts.map((fact, idx) => (
                  <li key={idx} className="lab-keyfact-item">
                    <CheckCircle2 size={16} color="#10B981" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveCellLab;
