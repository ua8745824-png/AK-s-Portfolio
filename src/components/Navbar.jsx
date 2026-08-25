import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Sparkles, Menu, X, Calendar, BookOpen, FlaskConical, HelpCircle, UserCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { BRAND_DATA } from '../data/academyData';

const Navbar = ({ onOpenAdmissionModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Detect active section
      const sections = ['hero', 'pillars', 'weekly-plan', 'courses', 'cell-lab', 'quiz', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'pillars', label: '5 Pillars' },
    { id: 'weekly-plan', label: '7-Day Plan' },
    { id: 'courses', label: 'Classes (9th-12th)' },
    { id: 'cell-lab', label: 'Bio Lab' },
    { id: 'quiz', label: 'Quiz' },
    { id: 'contact', label: 'Campus & Contact' }
  ];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="top-bar">
        <div className="top-bar-inner">
          <div className="top-bar-announcement">
            <span className="pulse-dot"></span>
            <span>{BRAND_DATA.bannerText}</span>
          </div>
          <div className="top-bar-links">
            <a
              href={`tel:${BRAND_DATA.phoneRaw}`}
              className="top-bar-link"
            >
              <Phone size={13} color="#E5A93C" />
              <span>{BRAND_DATA.phone}</span>
            </a>
            <span className="top-bar-link" style={{ cursor: 'default' }}>
              <MapPin size={13} color="#10B981" />
              <span>Model Town Nehr Stop, Taxila</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container navbar-container">
          <BrandLogo size="medium" onClick={() => scrollToSection('hero')} />

          {/* Desktop Nav Items */}
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => scrollToSection(link.id)}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Nav Actions */}
          <div className="nav-actions">
            <a
              href={`tel:${BRAND_DATA.phoneRaw}`}
              className="phone-quick-btn"
              title="Call Academy Directly"
            >
              <Phone size={15} />
              <span>{BRAND_DATA.phone}</span>
            </a>

            <button
              className="btn-primary"
              onClick={() => onOpenAdmissionModal()}
              style={{ padding: '0.65rem 1.4rem', fontSize: '0.88rem' }}
            >
              <Sparkles size={15} />
              <span>Book Demo Class</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
          {navLinks.map((link) => (
            <button
              key={link.id}
              className="mobile-drawer-link"
              onClick={() => scrollToSection(link.id)}
              style={{ textAlign: 'left', background: 'none' }}
            >
              {link.label}
            </button>
          ))}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            <a
              href={`tel:${BRAND_DATA.phoneRaw}`}
              className="btn-secondary"
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <Phone size={16} />
              <span>Call: {BRAND_DATA.phone}</span>
            </a>
            <button
              className="btn-primary"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmissionModal();
              }}
              style={{ width: '100%', justifyContent: 'center' }}
            >
              <UserCheck size={16} />
              <span>Admissions & Demo Registration</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
