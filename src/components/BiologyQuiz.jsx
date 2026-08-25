import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, Sparkles, RotateCcw, ArrowRight, Award, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { QUIZ_QUESTIONS, BRAND_DATA } from '../data/academyData';

const BiologyQuiz = ({ onOpenAdmissionModal }) => {
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentQIndex];

  const handleSelectOption = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQ.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      // Trigger Confetti if scored well!
      if (score >= 3) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentQIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  const handleWhatsAppQuizResult = () => {
    const text = encodeURIComponent(`Hello AK Biology Academy! I completed the Diagnostic Biology Quiz on your website and scored ${score}/${QUIZ_QUESTIONS.length}. I would like to get a personalized assessment and join your upcoming batch.`);
    window.open(`https://wa.me/${BRAND_DATA.phoneRaw}?text=${text}`, '_blank');
  };

  return (
    <section id="quiz" className="section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge gold">
            <HelpCircle size={13} />
            <span>INTERACTIVE KNOWLEDGE TEST</span>
          </div>
          <h2 className="section-title">
            Test Your <span className="text-gold-gradient">Bio Concept Mastery</span>
          </h2>
          <p className="section-subtitle">
            Experience our Friday assessment format with this 5-question conceptual diagnostic quiz. Test your understanding of high-yield board topics.
          </p>
        </div>

        <div className="quiz-wrapper">
          {!isFinished ? (
            <>
              {/* Progress Bar */}
              <div className="quiz-progress-bar-container">
                <div
                  className="quiz-progress-fill"
                  style={{ width: `${((currentQIndex + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                ></div>
              </div>

              {/* Header Meta */}
              <div className="quiz-header-meta">
                <span className="quiz-qnum">
                  Question {currentQIndex + 1} of {QUIZ_QUESTIONS.length}
                </span>
                <span className="quiz-topic-badge">{currentQ.topic}</span>
              </div>

              {/* Question */}
              <h3 className="quiz-question-text">{currentQ.question}</h3>

              {/* Options */}
              <div className="quiz-options-list">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctAnswer;
                  let optClass = 'quiz-opt-btn';

                  if (isAnswered) {
                    if (isCorrect) {
                      optClass += ' correct';
                    } else if (isSelected && !isCorrect) {
                      optClass += ' wrong';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      className={optClass}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                    >
                      <span className="quiz-opt-index">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span style={{ flexGrow: 1 }}>{opt}</span>
                      {isAnswered && isCorrect && <CheckCircle2 size={18} color="#10B981" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle size={18} color="#EF4444" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation Card */}
              {isAnswered && (
                <div className="quiz-explanation-card animate-fadeIn">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#F7D070', fontWeight: 700, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    <Sparkles size={15} /> Conceptual Rationale:
                  </div>
                  <p style={{ fontSize: '0.9rem', color: '#E2E8F0', lineHeight: 1.55 }}>
                    {currentQ.explanation}
                  </p>
                </div>
              )}

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                {isAnswered && (
                  <button
                    className="btn-primary"
                    onClick={handleNextQuestion}
                  >
                    <span>{currentQIndex < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Your Score'}</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </>
          ) : (
            /* Finished Results Screen */
            <div style={{ textAlign: 'center', padding: '1rem 0' }}>
              <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'rgba(229, 169, 60, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem auto', color: '#F7D070' }}>
                <Award size={36} />
              </div>

              <span className="section-badge gold" style={{ margin: '0 auto 1rem auto' }}>
                DIAGNOSTIC COMPLETE
              </span>

              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem' }}>
                Quiz Results Summary
              </h3>

              <div className="quiz-result-score">
                {score} / {QUIZ_QUESTIONS.length}
              </div>

              <p style={{ fontSize: '1.05rem', color: '#94A3B8', maxWidth: 500, margin: '0 auto 2rem auto' }}>
                {score === 5 && '🌟 Outstanding Mastery! You have a solid conceptual foundation for Board Top Scores and MDCAT.'}
                {score >= 3 && score < 5 && '👍 Good Effort! With our structured 7-day weekly practice, you can easily turn this into 100% board marks.'}
                {score < 3 && '💡 Great starting point! Our concept-first learning method will quickly clear all these fundamentals.'}
              </p>

              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <button
                  className="btn-secondary"
                  onClick={handleRestart}
                >
                  <RotateCcw size={16} />
                  <span>Retake Quiz</span>
                </button>

                <button
                  className="btn-whatsapp"
                  onClick={handleWhatsAppQuizResult}
                >
                  <MessageSquare size={16} />
                  <span>Discuss Score on WhatsApp</span>
                </button>

                <button
                  className="btn-primary"
                  onClick={() => onOpenAdmissionModal()}
                >
                  <Sparkles size={16} />
                  <span>Join AK Academy Batches</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default BiologyQuiz;
