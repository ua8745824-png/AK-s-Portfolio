import React from 'react';
import { Phone, MapPin, Mail, ArrowUp, Heart } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND_DATA } from '../data/academyData';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div>
            <BrandLogo size="medium" />
            <p className="footer-brand-desc">
              {BRAND_DATA.headline} Professional biology academy empowering matric and intermediate students in Taxila with deep concept clarity, systematic diagram drills, and top board results.
            </p>
            <div style={{ color: '#F7D070', fontSize: '0.85rem', fontStyle: 'italic', fontWeight: 600 }}>
              "{BRAND_DATA.slogan}"
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links-list">
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('hero')}>Home & Overview</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('pillars')}>5 Pillars of Excellence</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('weekly-plan')}>7-Day Weekly System</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('cell-lab')}>Interactive Bio Lab</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('quiz')}>Diagnostic Quiz</button>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Batches */}
          <div>
            <h4 className="footer-col-title">Classes & Batches</h4>
            <ul className="footer-links-list">
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('courses')}>9th Class Biology</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('courses')}>10th Class Biology</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('courses')}>11th Class (1st Year FSc)</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('courses')}>12th Class (2nd Year FSc)</button>
              </li>
              <li>
                <button className="footer-link-item" onClick={() => scrollTo('courses')}>MDCAT Biology Foundation</button>
              </li>
            </ul>
          </div>

          {/* Col 4: Campus & Hotline */}
          <div>
            <h4 className="footer-col-title">Taxila Campus</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', color: '#CBD5E1' }}>
                <MapPin size={18} color="#10B981" style={{ flexShrink: 0, marginTop: '2px' }} />
                <span>{BRAND_DATA.address}, Taxila</span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', color: '#CBD5E1' }}>
                <Phone size={18} color="#E5A93C" style={{ flexShrink: 0, marginTop: '2px' }} />
                <a href={`tel:${BRAND_DATA.phoneRaw}`} style={{ color: '#F7D070', fontWeight: 700 }}>
                  {BRAND_DATA.phone}
                </a>
              </div>
              <div style={{ color: '#94A3B8', fontSize: '0.82rem', marginTop: '0.5rem' }}>
                <strong>Batches:</strong> {BRAND_DATA.timing}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <div>
            © {new Date().getFullYear()} <strong>{BRAND_DATA.name}</strong>. All Rights Reserved.
          </div>
          <div style={{ color: '#E5A93C', fontWeight: 600, fontSize: '0.88rem' }}>
            Your Success, Our Mission.
          </div>
          <button
            onClick={scrollToTop}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#94A3B8', fontSize: '0.85rem' }}
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
