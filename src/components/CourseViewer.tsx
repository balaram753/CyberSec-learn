import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Check, ChevronLeft, ChevronRight, BookOpen, Clock } from 'lucide-react';
import { type Module } from '../data/coursesData';
import { useAuth } from '../contexts/AuthContext';

interface CourseViewerProps {
  module: Module;
  onClose: () => void;
}

const CourseViewer = ({ module, onClose }: CourseViewerProps) => {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());
  const { user, updateUserProgress } = useAuth();

  const currentLesson = module.lessons[currentLessonIndex];

  useEffect(() => {
    // Load completed lessons from localStorage or Firebase
    const savedProgress = localStorage.getItem(`progress-${module.id}`);
    if (savedProgress) {
      setCompletedLessons(new Set(JSON.parse(savedProgress)));
    }
  }, [module.id]);

  const markAsComplete = () => {
    const newCompleted = new Set(completedLessons);
    newCompleted.add(currentLesson.id);
    setCompletedLessons(newCompleted);
    
    // Save to localStorage
    localStorage.setItem(`progress-${module.id}`, JSON.stringify(Array.from(newCompleted)));
    
    // Save to Firebase if user is logged in
    if (user) {
      updateUserProgress(module.id, currentLesson.id, true);
    }
  };

  const goToNextLesson = () => {
    if (currentLessonIndex < module.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const goToPreviousLesson = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  const isLessonCompleted = (lessonId: string) => completedLessons.has(lessonId);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-lg)',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 50 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-color)',
          maxWidth: '1200px',
          width: '100%',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-xl)'
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: 'var(--spacing-xl)',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--bg-tertiary)'
          }}
        >
          <div>
            <h2 style={{ marginBottom: 'var(--spacing-xs)' }}>{module.title}</h2>
            <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                <BookOpen size={16} />
                Lesson {currentLessonIndex + 1} of {module.lessons.length}
              </span>
              <span>•</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)' }}>
                <Clock size={16} />
                {currentLesson.duration}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: 'var(--spacing-sm)',
              borderRadius: 'var(--radius-md)',
              transition: 'all var(--transition-fast)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--bg-elevated)';
              e.currentTarget.style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--text-secondary)';
            }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Content Area */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          {/* Sidebar - Lesson List */}
          <div
            style={{
              width: '280px',
              borderRight: '1px solid var(--border-color)',
              overflowY: 'auto',
              background: 'var(--bg-primary)'
            }}
          >
            <div style={{ padding: 'var(--spacing-lg)' }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-md)', color: 'var(--text-secondary)' }}>
                Course Content
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                {module.lessons.map((lesson, index) => (
                  <div
                    key={lesson.id}
                    onClick={() => setCurrentLessonIndex(index)}
                    style={{
                      padding: 'var(--spacing-md)',
                      borderRadius: 'var(--radius-md)',
                      background: currentLessonIndex === index ? 'var(--bg-elevated)' : 'transparent',
                      border: `1px solid ${currentLessonIndex === index ? 'var(--color-primary)' : 'var(--border-color)'}`,
                      cursor: 'pointer',
                      transition: 'all var(--transition-fast)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-sm)' }}>
                      <div
                        style={{
                          width: '20px',
                          height: '20px',
                          borderRadius: '50%',
                          border: `2px solid ${isLessonCompleted(lesson.id) ? 'var(--color-success)' : 'var(--border-color)'}`,
                          background: isLessonCompleted(lesson.id) ? 'var(--color-success)' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}
                      >
                        {isLessonCompleted(lesson.id) && <Check size={12} color="white" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.25rem' }}>
                          {lesson.title}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                          {lesson.duration}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 'var(--spacing-2xl)'
            }}
          >
            <h1 style={{ marginBottom: 'var(--spacing-md)' }}>{currentLesson.title}</h1>
            
            {/* XP Badge */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-2xl)' }}>
              <span className="badge badge-primary" style={{ fontSize: '1rem', padding: 'var(--spacing-sm) var(--spacing-lg)' }}>
                ⭐ {currentLesson.xp} XP
              </span>
              <span className="badge" style={{ fontSize: '0.9rem' }}>
                <Clock size={14} />
                {currentLesson.duration}
              </span>
            </div>

            {/* Explanation */}
            <div className="glass-card" style={{ marginBottom: 'var(--spacing-xl)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)', color: 'var(--color-primary)' }}>
                📚 What You'll Learn
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {currentLesson.explanation}
              </p>
            </div>

            {/* Use in Cybersecurity */}
            <div className="glass-card" style={{ marginBottom: 'var(--spacing-xl)', background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(168, 85, 247, 0.05))' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)', color: 'var(--color-secondary)' }}>
                🎯 Real-World Application
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                {currentLesson.use_in_cyber}
              </p>
            </div>

            {/* Hands-On Labs */}
            {currentLesson.labs && currentLesson.labs.length > 0 && (
              <div className="glass-card" style={{ marginBottom: 'var(--spacing-xl)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-md)', color: 'var(--color-success)' }}>
                  🧪 Hands-On Practice
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                  {currentLesson.labs.map((lab, idx) => (
                    <li
                      key={idx}
                      style={{
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 'var(--spacing-sm)',
                        padding: 'var(--spacing-sm)',
                        background: 'var(--bg-elevated)',
                        borderRadius: 'var(--radius-md)'
                      }}
                    >
                      <span style={{ color: 'var(--color-success)' }}>▶</span>
                      <span>{lab}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quiz */}
            {currentLesson.quiz && currentLesson.quiz.length > 0 && (
              <div className="glass-card" style={{ marginBottom: 'var(--spacing-xl)', background: 'linear-gradient(135deg, rgba(234, 179, 8, 0.05), rgba(249, 115, 22, 0.05))' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-lg)', color: 'var(--color-warning)' }}>
                  ❓ Knowledge Check
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
                  {currentLesson.quiz.map((question, qIdx) => (
                    <div key={qIdx} style={{ padding: 'var(--spacing-md)', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-lg)' }}>
                      <p style={{ fontWeight: 600, marginBottom: 'var(--spacing-md)', color: 'var(--text-primary)' }}>
                        {qIdx + 1}. {question.q}
                      </p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                        {question.options.map((option, oIdx) => (
                          <div
                            key={oIdx}
                            style={{
                              padding: 'var(--spacing-sm) var(--spacing-md)',
                              background: option === question.answer ? 'rgba(34, 197, 94, 0.1)' : 'var(--bg-primary)',
                              border: `1px solid ${option === question.answer ? 'var(--color-success)' : 'var(--border-color)'}`,
                              borderRadius: 'var(--radius-md)',
                              color: option === question.answer ? 'var(--color-success)' : 'var(--text-secondary)',
                              fontSize: '0.95rem'
                            }}
                          >
                            {option === question.answer && '✓ '}{option}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mark as Complete Button */}
            {!isLessonCompleted(currentLesson.id) && (
              <button
                onClick={markAsComplete}
                className="btn btn-primary"
                style={{ marginTop: 'var(--spacing-xl)', width: '100%', fontSize: '1.1rem', padding: 'var(--spacing-lg)' }}
              >
                <Check size={20} />
                Mark as Complete & Earn {currentLesson.xp} XP
              </button>
            )}

            {isLessonCompleted(currentLesson.id) && (
              <div
                style={{
                  marginTop: 'var(--spacing-xl)',
                  padding: 'var(--spacing-lg)',
                  background: 'rgba(34, 197, 94, 0.1)',
                  border: '2px solid var(--color-success)',
                  borderRadius: 'var(--radius-lg)',
                  textAlign: 'center',
                  color: 'var(--color-success)',
                  fontWeight: 600
                }}
              >
                ✓ Completed! You earned {currentLesson.xp} XP
              </div>
            )}
          </div>
        </div>

        {/* Footer - Navigation */}
        <div
          style={{
            padding: 'var(--spacing-xl)',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            background: 'var(--bg-tertiary)'
          }}
        >
          <button
            onClick={goToPreviousLesson}
            disabled={currentLessonIndex === 0}
            className="btn btn-secondary"
            style={{
              opacity: currentLessonIndex === 0 ? 0.5 : 1,
              cursor: currentLessonIndex === 0 ? 'not-allowed' : 'pointer'
            }}
          >
            <ChevronLeft size={20} />
            Previous
          </button>
          
          <div style={{ color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)' }}>
            <span>{completedLessons.size} of {module.lessons.length} completed</span>
            <div
              style={{
                width: '150px',
                height: '8px',
                background: 'var(--bg-elevated)',
                borderRadius: 'var(--radius-full)',
                overflow: 'hidden'
              }}
            >
              <div
                style={{
                  width: `${(completedLessons.size / module.lessons.length) * 100}%`,
                  height: '100%',
                  background: 'var(--gradient-primary)',
                  transition: 'width var(--transition-base)'
                }}
              />
            </div>
          </div>

          <button
            onClick={goToNextLesson}
            disabled={currentLessonIndex === module.lessons.length - 1}
            className="btn btn-primary"
            style={{
              opacity: currentLessonIndex === module.lessons.length - 1 ? 0.5 : 1,
              cursor: currentLessonIndex === module.lessons.length - 1 ? 'not-allowed' : 'pointer'
            }}
          >
            Next
            <ChevronRight size={20} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CourseViewer;
