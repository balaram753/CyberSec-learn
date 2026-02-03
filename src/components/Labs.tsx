import { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Target, Clock, Award, TrendingUp, Lock } from 'lucide-react';
import { labsData } from '../data/coursesData';
import CustomAlert from './CustomAlert';

const Labs = () => {
  const [showLabAlert, setShowLabAlert] = useState(false);
  const [showDetailsAlert, setShowDetailsAlert] = useState(false);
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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Web Security':
        return '🌐';
      case 'Network Security':
        return '🔒';
      case 'Cryptography':
        return '🔐';
      case 'Malware Analysis':
        return '🦠';
      default:
        return '🎯';
    }
  };

  return (
    <section id="labs" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Hands-On Labs</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto var(--spacing-3xl)', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Practice your skills in safe, isolated environments. Real-world scenarios to test your knowledge.
          </p>
        </motion.div>

        <div className="grid grid-2">
          {labsData.map((lab, index) => (
            <motion.div
              key={lab.id}
              className="glass-card"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
            >
              {/* Category Badge */}
              <div
                style={{
                  position: 'absolute',
                  top: 'var(--spacing-lg)',
                  right: 'var(--spacing-lg)',
                  fontSize: '2rem'
                }}
              >
                {getCategoryIcon(lab.category)}
              </div>

              <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
                  <div
                    style={{
                      padding: 'var(--spacing-md)',
                      background: 'var(--bg-elevated)',
                      borderRadius: 'var(--radius-lg)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Terminal size={28} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-xs)' }}>
                      {lab.title}
                    </h3>
                    <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
                      <span
                        className="badge"
                        style={{
                          borderColor: getDifficultyColor(lab.difficulty),
                          color: getDifficultyColor(lab.difficulty),
                          background: `${getDifficultyColor(lab.difficulty)}22`
                        }}
                      >
                        {lab.difficulty}
                      </span>
                      <span className="badge">
                        <Clock size={14} />
                        {lab.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', lineHeight: 1.6 }}>
                  {lab.description}
                </p>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, marginBottom: 'var(--spacing-sm)', color: 'var(--text-primary)' }}>
                    <Target size={16} style={{ display: 'inline', marginRight: '0.5rem' }} />
                    Learning Objectives:
                  </div>
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                    {lab.objectives.map((objective, idx) => (
                      <li
                        key={idx}
                        style={{
                          color: 'var(--text-secondary)',
                          fontSize: '0.9rem',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 'var(--spacing-sm)'
                        }}
                      >
                        <span style={{ color: 'var(--color-success)', marginTop: '0.2rem' }}>✓</span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--border-color)' }}>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                    onClick={() => setShowLabAlert(true)}
                  >
                    <Lock size={16} />
                    Start Lab
                  </button>
                  <button
                    className="btn btn-secondary"
                    onClick={() => setShowDetailsAlert(true)}
                  >
                    <Award size={16} />
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lab Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: 'var(--spacing-3xl)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 'var(--spacing-xl)'
          }}
        >
          <div className="glass-card" style={{ textAlign: 'center' }}>
            <TrendingUp size={32} style={{ color: 'var(--color-primary)', margin: '0 auto var(--spacing-md)' }} />
            <div style={{ fontSize: '2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'var(--spacing-sm)' }}>
              95%
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Success Rate
            </div>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <Terminal size={32} style={{ color: 'var(--color-secondary)', margin: '0 auto var(--spacing-md)' }} />
            <div style={{ fontSize: '2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'var(--spacing-sm)' }}>
              50+
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Active Labs
            </div>
          </div>

          <div className="glass-card" style={{ textAlign: 'center' }}>
            <Award size={32} style={{ color: 'var(--color-accent)', margin: '0 auto var(--spacing-md)' }} />
            <div style={{ fontSize: '2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'var(--spacing-sm)' }}>
              1000+
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Completions
            </div>
          </div>
        </motion.div>
      </div>

      {/* Lab Environment Alert */}
      <CustomAlert
        isOpen={showLabAlert}
        onClose={() => setShowLabAlert(false)}
        title="Lab Environment Under Construction"
        message="We are gathering resources from the DARK WEB for you... Stay tuned, hacker! 😎"
        emoji="🌚"
      />

      {/* Lab Details Alert */}
      <CustomAlert
        isOpen={showDetailsAlert}
        onClose={() => setShowDetailsAlert(false)}
        title="Lab Details Coming Soon"
        message="We are gathering resources from the DARK WEB for you... Contact Dev for more info! 😎"
        emoji="🌚"
      />
    </section>
  );
};

export default Labs;
