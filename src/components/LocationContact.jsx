import React, { useState } from 'react';
import { MapPin, Phone, MessageSquare, Clock, Send, Sparkles, Navigation, CheckCircle2 } from 'lucide-react';
import { BRAND_DATA } from '../data/academyData';

const LocationContact = () => {
  const [formData, setFormData] = useState({
    studentName: '',
    contactNumber: '',
    targetClass: '9th Class',
    board: 'Federal Board (FBISE)',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*New Admission Inquiry - AK Biology Academy*\n` +
      `👤 *Student Name:* ${formData.studentName}\n` +
      `📞 *Contact:* ${formData.contactNumber}\n` +
      `🎓 *Target Class:* ${formData.targetClass}\n` +
      `🏛️ *Board:* ${formData.board}\n` +
      `💬 *Inquiry / Message:* ${formData.message || 'I would like to join the free demo class.'}`
    );

    window.open(`https://wa.me/${BRAND_DATA.phoneRaw}?text=${text}`, '_blank');
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge gold">
            <MapPin size={13} />
            <span>VISIT & GET IN TOUCH</span>
          </div>
          <h2 className="section-title">
            Visit Our <span className="text-gold-gradient">Taxila Campus</span>
          </h2>
          <p className="section-subtitle">
            Experience our visual biology classroom in person or connect directly with our admissions coordinator on WhatsApp.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Contact Cards & Campus Details */}
          <div className="contact-info-card">
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '1.5rem' }}>
              Campus Information
            </h3>

            {/* Address */}
            <div className="contact-item">
              <div className="contact-item-icon">
                <MapPin size={24} />
              </div>
              <div>
                <div className="contact-item-title">Academy Location</div>
                <div className="contact-item-val">{BRAND_DATA.address}</div>
                <div style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: '0.2rem' }}>{BRAND_DATA.city}</div>
              </div>
            </div>

            {/* Direct Phone / WhatsApp */}
            <div className="contact-item">
              <div className="contact-item-icon gold">
                <Phone size={24} />
              </div>
              <div>
                <div className="contact-item-title">Direct Call & WhatsApp</div>
                <div className="contact-item-val">
                  <a href={`tel:${BRAND_DATA.phoneRaw}`} style={{ color: '#F7D070' }}>
                    {BRAND_DATA.phone}
                  </a>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#10B981', marginTop: '0.2rem', fontWeight: 600 }}>
                  Active WhatsApp Query Desk
                </div>
              </div>
            </div>

            {/* Campus Timings */}
            <div className="contact-item">
              <div className="contact-item-icon">
                <Clock size={24} />
              </div>
              <div>
                <div className="contact-item-title">Visiting & Batch Hours</div>
                <div className="contact-item-val" style={{ fontSize: '1rem' }}>
                  {BRAND_DATA.timing}
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1rem' }}>
              <a
                href={`https://wa.me/${BRAND_DATA.phoneRaw}?text=${encodeURIComponent('Hello AK Biology Academy! I want to visit your Taxila campus.')}`}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
                style={{ flex: 1, minWidth: '180px' }}
              >
                <MessageSquare size={16} />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`tel:${BRAND_DATA.phoneRaw}`}
                className="btn-secondary"
                style={{ flex: 1, minWidth: '150px' }}
              >
                <Phone size={16} />
                <span>Call Now</span>
              </a>
            </div>

            {/* Map Direction Guide */}
            <div style={{ marginTop: '2rem', borderRadius: '12px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
              <div style={{ background: 'rgba(6, 14, 25, 0.9)', padding: '0.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#F7D070', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Navigation size={14} /> Nehr Stop, Model Town Landmark
                </span>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('New Model Town Nehr Stop Taxila')}`}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontSize: '0.78rem', color: '#10B981', fontWeight: 700, textDecoration: 'underline' }}
                >
                  Open in Google Maps ↗
                </a>
              </div>
              <iframe
                title="AK Biology Academy Taxila Location Map"
                src="https://maps.google.com/maps?q=New%20Model%20Town%20Taxila%20Pakistan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="160"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Right Column: Admission Inquiry Form */}
          <div className="inquiry-form-card">
            <div style={{ marginBottom: '1.5rem' }}>
              <span className="section-badge gold" style={{ margin: '0 0 0.5rem 0' }}>
                <Sparkles size={13} />
                <span>QUICK REGISTRATION</span>
              </span>
              <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#FFFFFF' }}>
                Send Admission Inquiry
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#94A3B8' }}>
                Fill in the details below to instantly connect with our faculty on WhatsApp.
              </p>
            </div>

            {isSubmitted && (
              <div style={{ background: 'rgba(16, 185, 129, 0.15)', border: '1px solid #10B981', padding: '1rem', borderRadius: '10px', color: '#A7F3D0', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.25rem' }}>
                <CheckCircle2 size={18} color="#10B981" />
                <span>Inquiry drafted! Redirecting to WhatsApp...</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Student Full Name *</label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Zain Ahmed"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">WhatsApp / Phone Number *</label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  placeholder="e.g. 0300 1234567"
                  className="form-input"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Target Class</label>
                  <select
                    name="targetClass"
                    value={formData.targetClass}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="9th Class">9th Class</option>
                    <option value="10th Class">10th Class</option>
                    <option value="11th Class (1st Year FSc)">11th Class (1st Year FSc)</option>
                    <option value="12th Class (2nd Year FSc)">12th Class (2nd Year FSc)</option>
                    <option value="MDCAT Foundation">MDCAT Foundation</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Board / System</label>
                  <select
                    name="board"
                    value={formData.board}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="Federal Board (FBISE)">Federal Board (FBISE)</option>
                    <option value="Rawalpindi Board (BISE)">Rawalpindi Board</option>
                    <option value="Punjab Boards">Other Punjab Board</option>
                    <option value="KPK Board">KPK Board</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Questions / Specific Subject Queries</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Ask about batch timings, fee concessions, demo class slots..."
                  className="form-textarea"
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{ width: '100%', padding: '0.95rem', fontSize: '1rem' }}
              >
                <Send size={18} />
                <span>Submit & Connect on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationContact;
