import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Globe, Lock, Shield, AlertTriangle, Cloud, Clock, Award, ChevronRight, Monitor, Code, Target, Eye, Search, FileText } from 'lucide-react';
import { coursesData, type Module } from '../data/coursesData';
import CourseViewer from './CourseViewer';
import CustomAlert from './CustomAlert';

const iconMap: Record<string, any> = {
  Network,
  Globe,
  Lock,
  Shield,
  AlertTriangle,
  Cloud,
  Monitor,
  Code,
  Target,
  Eye,
  Search,
  FileText
};

const LearningPath = () => {
  const [selectedModule, setSelectedModule] = useState<Module | null>(null);
  const [showConstructionAlert, setShowConstructionAlert] = useState(false);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return 'var(--color-success)';
      case 'Intermediate':
        return 'var(--color-warning)';
      case 'Advanced':
        return 'var(--color-danger)';
      default:
        return 'var(--color-primary)';
    }
  };

  return (
    <>
      <section id="learning" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Cybersecurity Learning Roadmap</h2>
            <p style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto var(--spacing-xl)', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
              Follow our structured curriculum based on roadmap.sh. Progress through 6 phases from Foundation to Advanced topics.
            </p>
          </motion.div>

          {/* Group modules by phase */}
          {['Foundation', 'Security Essentials', 'Technical Skills', 'Offensive Security', 'Defensive Security', 'Advanced'].map((phase, phaseIndex) => {
            const phaseModules = coursesData.filter(m => m.phase === phase);
            if (phaseModules.length === 0) return null;

            return (
              <div key={phase} style={{ marginBottom: 'var(--spacing-3xl)' }}>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: phaseIndex * 0.1 }}
                  style={{ marginBottom: 'var(--spacing-xl)' }}
                >
                  <h3 style={{
                    fontSize: '1.75rem',
                    marginBottom: 'var(--spacing-sm)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 'var(--spacing-md)'
                  }}>
                    <span style={{
                      background: 'var(--gradient-primary)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontWeight: 800
                    }}>
                      Phase {phaseIndex + 1}:
                    </span>
                    <span>{phase}</span>
                  </h3>
                  <p style={{ color: 'var(--text-tertiary)', fontSize: '0.95rem' }}>
                    {phaseIndex === 0 && 'Build your foundational knowledge in computing and security basics'}
                    {phaseIndex === 1 && 'Master core security principles and cryptography'}
                    {phaseIndex === 2 && 'Develop practical skills across multiple security domains'}
                    {phaseIndex === 3 && 'Learn offensive security and ethical hacking techniques'}
                    {phaseIndex === 4 && 'Master defensive security and incident response'}
                    {phaseIndex === 5 && 'Explore advanced topics and specialized areas'}
                  </p>
                </motion.div>

                <div className="grid grid-3">
                  {phaseModules.map((module, index) => {
                    const IconComponent = iconMap[module.icon] || Shield;

                    return (
                      <motion.div
                        key={module.id}
                        className="glass-card"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        onClick={() => {
                          // Only allow Phase 1 (Foundation) modules to open
                          if (module.phase === 'Foundation') {
                            setSelectedModule(module);
                          } else {
                            setShowConstructionAlert(true);
                          }
                        }}
                        style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden', opacity: module.phase === 'Foundation' ? 1 : 0.7 }}
                      >
                        {/* Gradient overlay */}
                        <div
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '4px',
                            background: `linear-gradient(90deg, ${module.color}, ${module.color}88)`
                          }}
                        />

                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-lg)' }}>
                          <div
                            style={{
                              padding: 'var(--spacing-md)',
                              background: `${module.color}22`,
                              borderRadius: 'var(--radius-lg)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center'
                            }}
                          >
                            <IconComponent size={32} style={{ color: module.color }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-xs)' }}>
                              {module.title}
                            </h3>
                            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                              <span
                                className="badge"
                                style={{
                                  borderColor: getDifficultyColor(module.difficulty),
                                  color: getDifficultyColor(module.difficulty),
                                  background: `${getDifficultyColor(module.difficulty)}22`
                                }}
                              >
                                {module.difficulty}
                              </span>
                              <span className="badge">
                                <Clock size={14} />
                                {module.duration}
                              </span>
                            </div>
                          </div>
                        </div>

                        <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', lineHeight: 1.6 }}>
                          {module.description}
                        </p>

                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--border-color)' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
                            <Award size={16} />
                            <span>{module.lessons.length} Lessons</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-xs)', color: module.color, fontWeight: 600 }}>
                            <span>Start Learning</span>
                            <ChevronRight size={18} />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Viewer Modal */}
      <AnimatePresence>
        {selectedModule && (
          <CourseViewer
            module={selectedModule}
            onClose={() => setSelectedModule(null)}
          />
        )}
      </AnimatePresence>

      <CustomAlert
        isOpen={showConstructionAlert}
        onClose={() => setShowConstructionAlert(false)}
        title="Website Under Construction"
        message="We are gathering resources from the DARK WEB for you... Contact Dev for more info! 😎"
        emoji="🌚"
      />
    </>
  );
};

export default LearningPath;
