import React, { useState } from 'react';
import { Award, Star, Quote, CheckCircle2, ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import { TESTIMONIALS, FAQS } from '../data/academyData';

const Testimonials = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="results" className="section" style={{ background: 'radial-gradient(ellipse at 20% 80%, rgba(229, 169, 60, 0.06) 0%, transparent 60%)' }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge gold">
            <Award size={13} />
            <span>REAL RESULTS & PROVEN SUCCESS</span>
          </div>
          <h2 className="section-title">
            What Our <span className="text-gold-gradient">Students Say</span>
          </h2>
          <p className="section-subtitle">
            Consistent top board positions and medical college admissions achieved through our weekly practice pedagogy.
          </p>
        </div>

        {/* Testimonials 3-Card Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.75rem', marginBottom: '5rem' }}>
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', gap: '3px' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="#F7D070" color="#F7D070" />
                  ))}
                </div>
                <span style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(16, 185, 129, 0.12)', padding: '0.2rem 0.6rem', border: '1px solid rgba(16, 185, 129, 0.3)', borderRadius: '999px' }}>
                  <CheckCircle2 size={12} /> {t.board}
                </span>
              </div>

              <p style={{ fontStyle: 'italic', fontSize: '0.95rem', color: '#E2E8F0', lineHeight: 1.65, marginBottom: '1.5rem', flexGrow: 1 }}>
                "{t.quote}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem' }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg, #10B981, #E5A93C)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0B192C', fontWeight: 800, fontSize: '1.1rem' }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '1rem', fontWeight: 800, color: '#FFFFFF' }}>{t.name}</div>
                  <div style={{ fontSize: '0.82rem', color: '#F7D070', fontWeight: 600 }}>{t.score}</div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{t.class}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs Section */}
        <div style={{ maxWidth: 840, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="section-badge">
              <HelpCircle size={13} />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </div>
            <h3 style={{ fontSize: '1.85rem', fontWeight: 800, color: '#FFFFFF' }}>
              Everything You Need to Know
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;

              return (
                <div
                  key={idx}
                  className="glass-card"
                  style={{ borderRadius: '14px', overflow: 'hidden', border: isOpen ? '1px solid var(--gold-primary)' : '1px solid rgba(255, 255, 255, 0.08)' }}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    style={{ width: '100%', padding: '1.25rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left', color: '#FFFFFF', fontSize: '1rem', fontWeight: 700 }}
                  >
                    <span>{faq.question}</span>
                    {isOpen ? <ChevronUp size={20} color="#F7D070" /> : <ChevronDown size={20} color="#94A3B8" />}
                  </button>

                  {isOpen && (
                    <div style={{ padding: '0 1.5rem 1.25rem 1.5rem', color: '#94A3B8', fontSize: '0.92rem', lineHeight: 1.65, borderTop: '1px solid rgba(255, 255, 255, 0.05)', paddingTop: '0.75rem' }}>
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
