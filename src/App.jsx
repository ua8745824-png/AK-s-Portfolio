import React, { useState } from 'react';
import Navbar from './components/Navbar';
import BioCanvasBackground from './components/BioCanvasBackground';
import Hero from './components/Hero';
import CorePillars from './components/CorePillars';
import WeeklyPlan from './components/WeeklyPlan';
import CourseExplorer from './components/CourseExplorer';
import InteractiveCellLab from './components/InteractiveCellLab';
import BiologyQuiz from './components/BiologyQuiz';
import Testimonials from './components/Testimonials';
import LocationContact from './components/LocationContact';
import Footer from './components/Footer';
import AdmissionModal from './components/AdmissionModal';
import { MessageSquare, Phone } from 'lucide-react';
import { BRAND_DATA } from './data/academyData';
import './styles/components.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedClass, setPreselectedClass] = useState('9th Class');
  const [selectedClassForExplorer, setSelectedClassForExplorer] = useState('class-9');

  const handleOpenModal = (className = '9th Class') => {
    setPreselectedClass(className);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSelectClassInHero = (classId) => {
    setSelectedClassForExplorer(classId);
  };

  return (
    <div className="app-root">
      {/* Interactive Biology Ambient Particle Canvas */}
      <BioCanvasBackground />

      {/* Main Navbar */}
      <Navbar onOpenAdmissionModal={() => handleOpenModal()} />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section with 3D Visual Showcase */}
        <Hero
          onOpenAdmissionModal={() => handleOpenModal()}
          onSelectClass={handleSelectClassInHero}
        />

        {/* 2. 5 Pillars of Excellence */}
        <CorePillars />

        {/* 3. 7-Day Weekly Learning Plan (Signature Methodology) */}
        <WeeklyPlan onOpenAdmissionModal={() => handleOpenModal()} />

        {/* 4. Course Syllabus & Class Explorer (9th - 12th) */}
        <CourseExplorer
          selectedClassId={selectedClassForExplorer}
          onOpenAdmissionModal={handleOpenModal}
        />

        {/* 5. Interactive Visual Bio-Lab (Organelle Explorer) */}
        <InteractiveCellLab />

        {/* 6. Diagnostic Biology Quiz Module */}
        <BiologyQuiz onOpenAdmissionModal={() => handleOpenModal()} />

        {/* 7. Student Success, Board Toppers & FAQs */}
        <Testimonials />

        {/* 8. Taxila Campus Locator, Google Map & Direct Contact */}
        <LocationContact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Admission / Free Demo Class Modal */}
      <AdmissionModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        preselectedClass={preselectedClass}
      />

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={`https://wa.me/${BRAND_DATA.phoneRaw}?text=${encodeURIComponent('Hello AK Biology Academy! I would like to inquire about admissions and batch timings.')}`}
        target="_blank"
        rel="noreferrer"
        className="floating-whatsapp-btn"
        title="Chat on WhatsApp (03180887118)"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          zIndex: 999,
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: '#25D366',
          color: '#FFFFFF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 25px rgba(37, 211, 102, 0.45), 0 0 0 2px rgba(255, 255, 255, 0.2)',
          transition: 'transform 0.25s ease, box-shadow 0.25s ease',
          textDecoration: 'none'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1) translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 12px 30px rgba(37, 211, 102, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1) translateY(0)';
          e.currentTarget.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.45)';
        }}
      >
        <MessageSquare size={26} />
      </a>
    </div>
  );
}

export default App;
