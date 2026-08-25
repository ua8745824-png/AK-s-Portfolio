import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  BookOpen, 
  Dna, 
  FileText, 
  Lightbulb, 
  CheckSquare, 
  Target, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { WEEKLY_LEARNING_PLAN, BRAND_DATA } from '../data/academyData';

const iconMap = {
  BookOpen,
  Dna,
  FileText,
  Lightbulb,
  CheckSquare,
  Target,
  TrendingUp
};

const WeeklyPlan = ({ onOpenAdmissionModal }) => {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(false);

  useEffect(() => {
    if (!autoRotate) return;
    const interval = setInterval(() => {
      setActiveDayIndex((prev) => (prev + 1) % WEEKLY_LEARNING_PLAN.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [autoRotate]);

  const activeDay = WEEKLY_LEARNING_PLAN[activeDayIndex];
  const ActiveIcon = iconMap[activeDay.icon] || Calendar;

  return (
    <section id="weekly-plan" className="section" style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(13, 33, 58, 0.4) 0%, transparent 80%)' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <Calendar size={13} />
            <span>OUR SIGNATURE PEDAGOGY</span>
          </div>
          <h2 className="section-title">
            The 7-Day <span className="text-emerald-gradient">Weekly Learning Plan</span>
          </h2>
          <p className="section-subtitle">
            Success in Biology is not an accident; it is the natural outcome of a consistent, scientifically structured 7-day routine designed so that no concept is left unpracticed.
          </p>
        </div>

        <div className="weekly-container">
          {/* Top 7-Day Navigation Tabs */}
          <div className="weekly-nav-strip">
            {WEEKLY_LEARNING_PLAN.map((plan, idx) => {
              const IconComp = iconMap[plan.icon] || Calendar;
              const isActive = activeDayIndex === idx;

              return (
                <button
                  key={plan.day}
                  className={`day-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setAutoRotate(false);
                    setActiveDayIndex(idx);
                  }}
                  title={`View ${plan.day} routine`}
                >
                  <span className="day-badge">{plan.dayShort}</span>
                  <span className="day-title-short">{plan.title}</span>
                  <div style={{ marginTop: '0.4rem', color: isActive ? '#F7D070' : '#64748B' }}>
                    <IconComp size={16} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Day Full Display Card */}
          <div className="active-day-display">
            {/* Left Info Panel */}
            <div>
              <div className="day-header-meta">
                <span className="day-pill-active">{activeDay.day.toUpperCase()}</span>
                <span className="day-focus-tag">{activeDay.focus}</span>
              </div>

              <h3 className="day-main-title">{activeDay.title}</h3>
              <div className="day-subtext">{activeDay.subtext}</div>
              <p className="day-detailed-desc">{activeDay.description}</p>

              <div className="day-action-box">
                <div className="day-action-label">
                  <CheckCircle2 size={15} />
                  <span>Student Goal for {activeDay.day}</span>
                </div>
                <div className="day-action-text">{activeDay.actionItem}</div>
              </div>
            </div>

            {/* Right Visual / Strategy Breakdown */}
            <div style={{ background: 'rgba(7, 18, 32, 0.7)', borderRadius: '16px', padding: '1.75rem', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '12px', background: 'rgba(229, 169, 60, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F7D070' }}>
                  <ActiveIcon size={24} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', color: '#94A3B8', fontWeight: 600 }}>ACADEMY BENCHMARK</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFFFFF' }}>Step {activeDayIndex + 1} of 7 in Weekly Cycle</div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: '#E2E8F0' }}>
                  <Clock size={16} color="#10B981" />
                  <span><strong>Duration:</strong> 75 mins Lecture + 30 mins Active Practice</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: '#E2E8F0' }}>
                  <Sparkles size={16} color="#E5A93C" />
                  <span><strong>Target:</strong> Zero Backlog Policy & 100% Concept Retention</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.88rem', color: '#E2E8F0' }}>
                  <HelpCircle size={16} color="#34D399" />
                  <span><strong>Assessment:</strong> Evaluated in Friday's 15-Question Test</span>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                <button
                  className="btn-emerald"
                  onClick={() => onOpenAdmissionModal()}
                  style={{ width: '100%', fontSize: '0.88rem', padding: '0.65rem 1rem' }}
                >
                  <span>Experience This in Demo Class</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>

          {/* Banner Signature Quote */}
          <div className="weekly-quote-ribbon">
            <div className="weekly-quote-text">
              “ <span>Every Week. Every Concept. Every Student.</span> Moving Forward. ”
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeeklyPlan;
