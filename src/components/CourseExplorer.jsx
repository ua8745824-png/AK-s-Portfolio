import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Clock, 
  CheckCircle2, 
  Download, 
  Sparkles, 
  ArrowRight,
  Dna,
  FileCheck2,
  CalendarDays
} from 'lucide-react';
import { COURSES_DATA, BRAND_DATA } from '../data/academyData';

const CourseExplorer = ({ selectedClassId, onOpenAdmissionModal }) => {
  const [activeCourseId, setActiveCourseId] = useState(selectedClassId || 'class-9');

  useEffect(() => {
    if (selectedClassId) {
      setActiveCourseId(selectedClassId);
    }
  }, [selectedClassId]);

  const activeCourse = COURSES_DATA.find((c) => c.id === activeCourseId) || COURSES_DATA[0];

  const handleWhatsAppSyllabus = (courseName) => {
    const text = encodeURIComponent(`Hello AK Biology Academy! I would like to request the detailed syllabus and test schedule for ${courseName}.`);
    window.open(`https://wa.me/${BRAND_DATA.phoneRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="courses" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge gold">
            <GraduationCap size={13} />
            <span>STRUCTURED ACADEMIC PROGRAMS</span>
          </div>
          <h2 className="section-title">
            Curriculum & <span className="text-gold-gradient">Class Batches</span>
          </h2>
          <p className="section-subtitle">
            Comprehensive biology coaching aligned with Federal Board (FBISE) and Punjab Text Book Board guidelines with integrated pre-medical foundation.
          </p>
        </div>

        {/* Course Class Tabs */}
        <div className="course-tabs-wrapper">
          {COURSES_DATA.map((course) => (
            <button
              key={course.id}
              className={`course-tab-btn ${activeCourseId === course.id ? 'active' : ''}`}
              onClick={() => setActiveCourseId(course.id)}
            >
              {course.grade}
            </button>
          ))}
        </div>

        {/* Active Course Card */}
        <div className="course-display-card glass-card">
          {/* Left: Overview & Batch Info */}
          <div>
            <div className="course-badge-row">
              <span className="section-badge" style={{ margin: 0, padding: '0.25rem 0.75rem' }}>
                {activeCourse.badge}
              </span>
              <span style={{ fontSize: '0.82rem', color: '#94A3B8', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={13} /> {activeCourse.duration}
              </span>
            </div>

            <h3 className="course-grade-title">{activeCourse.grade}</h3>
            <div className="course-subtitle">{activeCourse.subtitle}</div>
            <p className="course-desc">{activeCourse.description}</p>

            <div className="course-highlights-box">
              <div className="course-highlight-item">
                <CalendarDays size={16} color="#E5A93C" />
                <span><strong>Batch Timing:</strong> {activeCourse.batchTimings}</span>
              </div>
              <div className="course-highlight-item">
                <FileCheck2 size={16} color="#10B981" />
                <span><strong>Assessments:</strong> {activeCourse.testsIncluded}</span>
              </div>
              <div className="course-highlight-item">
                <Dna size={16} color="#38BDF8" />
                <span><strong>Diagram Focus:</strong> {activeCourse.highlightDiagrams.join(', ')}</span>
              </div>
            </div>

            <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <button
                className="btn-primary"
                onClick={() => onOpenAdmissionModal(activeCourse.grade)}
              >
                <Sparkles size={16} />
                <span>Enroll in {activeCourse.grade}</span>
              </button>

              <button
                className="btn-secondary"
                onClick={() => handleWhatsAppSyllabus(activeCourse.grade)}
              >
                <Download size={16} />
                <span>Get Syllabus PDF on WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Right: Key Units & Chapters Syllabus */}
          <div>
            <div className="course-units-header">
              <BookOpen size={18} color="#10B981" />
              <span>Key Chapters & Conceptual Modules</span>
            </div>

            <div className="course-units-container">
              {activeCourse.keyUnits.map((unit, idx) => (
                <div key={idx} className="course-unit-pill">
                  <span style={{ color: '#E5A93C', fontWeight: 800, fontSize: '0.8rem' }}>
                    0{idx + 1}.
                  </span>
                  <span>{unit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseExplorer;
