import React, { useState, useEffect } from 'react';
import { X, Sparkles, Send, CheckCircle2, User, Phone, BookOpen, GraduationCap } from 'lucide-react';
import { BRAND_DATA } from '../data/academyData';

const AdmissionModal = ({ isOpen, onClose, preselectedClass }) => {
  const [formData, setFormData] = useState({
    studentName: '',
    phone: '',
    classGrade: preselectedClass || '9th Class',
    board: 'Federal Board (FBISE)',
    preferredBatch: 'Evening Batch'
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedClass) {
      setFormData((prev) => ({ ...prev, classGrade: preselectedClass }));
    }
  }, [preselectedClass]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `*🌟 Free Demo Class Booking - AK Biology Academy*\n\n` +
      `👤 *Student Name:* ${formData.studentName}\n` +
      `📞 *Phone Number:* ${formData.phone}\n` +
      `🎓 *Class & Grade:* ${formData.classGrade}\n` +
      `🏛️ *Board:* ${formData.board}\n` +
      `⏰ *Preferred Batch:* ${formData.preferredBatch}\n\n` +
      `_Looking forward to attending the 2-day trial lecture._`
    );

    window.open(`https://wa.me/${BRAND_DATA.phoneRaw}?text=${text}`, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={22} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <span className="section-badge gold" style={{ margin: '0 auto 0.5rem auto' }}>
            <Sparkles size={13} />
            <span>2-DAY FREE TRIAL</span>
          </span>
          <h3 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#FFFFFF' }}>
            Book Your Free Demo Class
          </h3>
          <p style={{ fontSize: '0.88rem', color: '#94A3B8', marginTop: '0.35rem' }}>
            Experience concept clarity firsthand at our Taxila campus.
          </p>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(16, 185, 129, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem auto', color: '#10B981' }}>
              <CheckCircle2 size={36} />
            </div>
            <h4 style={{ fontSize: '1.3rem', color: '#FFFFFF', fontWeight: 700, marginBottom: '0.5rem' }}>
              Booking Sent!
            </h4>
            <p style={{ fontSize: '0.9rem', color: '#94A3B8' }}>
              Our faculty coordinator has received your request on WhatsApp.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Student Name *</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  required
                  placeholder="Enter full name"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">WhatsApp Number *</label>
              <input
                type="tel"
                required
                placeholder="e.g. 0318 0887118"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="form-input"
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Class</label>
                <select
                  value={formData.classGrade}
                  onChange={(e) => setFormData({ ...formData, classGrade: e.target.value })}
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
                <label className="form-label">Board</label>
                <select
                  value={formData.board}
                  onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                  className="form-select"
                >
                  <option value="Federal Board (FBISE)">Federal Board (FBISE)</option>
                  <option value="Rawalpindi Board">Rawalpindi Board</option>
                  <option value="Punjab Board">Punjab Board</option>
                  <option value="KPK Board">KPK Board</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', padding: '0.95rem', marginTop: '0.75rem', fontSize: '1rem' }}
            >
              <Send size={18} />
              <span>Confirm Demo Booking on WhatsApp</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdmissionModal;
