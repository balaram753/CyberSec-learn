import { motion } from 'framer-motion';
import { Award, Zap, Trophy, Star, Flame } from 'lucide-react';
import { coursesData } from '../data/coursesData';
import { useAuth } from '../contexts/AuthContext';

const Progress = () => {
  const { user } = useAuth();

  // Calculate progress from localStorage
  const calculateProgress = () => {
    let totalLessons = 0;
    let completedLessons = 0;

    coursesData.forEach((module) => {
      totalLessons += module.lessons.length;
      const savedProgress = localStorage.getItem(`progress-${module.id}`);
      if (savedProgress) {
        completedLessons += JSON.parse(savedProgress).length;
      }
    });

    return {
      total: totalLessons,
      completed: completedLessons,
      percentage: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0
    };
  };

  const progress = calculateProgress();

  const achievements = [
    { id: 1, title: 'First Steps', description: 'Complete your first lesson', icon: Star, unlocked: progress.completed >= 1, color: 'var(--color-primary)' },
    { id: 2, title: 'Quick Learner', description: 'Complete 5 lessons', icon: Zap, unlocked: progress.completed >= 5, color: 'var(--color-warning)' },
    { id: 3, title: 'Dedicated Student', description: 'Complete 10 lessons', icon: Trophy, unlocked: progress.completed >= 10, color: 'var(--color-success)' },
    { id: 4, title: 'On Fire!', description: 'Complete 20 lessons', icon: Flame, unlocked: progress.completed >= 20, color: 'var(--color-danger)' },
    { id: 5, title: 'Master', description: 'Complete all lessons', icon: Award, unlocked: progress.completed === progress.total && progress.total > 0, color: 'var(--color-accent)' }
  ];

  const moduleProgress = coursesData.map((module) => {
    const savedProgress = localStorage.getItem(`progress-${module.id}`);
    const completed = savedProgress ? JSON.parse(savedProgress).length : 0;
    const percentage = Math.round((completed / module.lessons.length) * 100);
    
    return {
      id: module.id,
      title: module.title,
      completed,
      total: module.lessons.length,
      percentage,
      color: module.color
    };
  });

  return (
    <section id="progress" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Your Progress</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto var(--spacing-3xl)', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            {user ? `Track your learning journey, ${user.displayName || 'learner'}!` : 'Sign in to track your progress across all modules.'}
          </p>
        </motion.div>

        {/* Overall Progress */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{
            padding: 'var(--spacing-2xl)',
            marginBottom: 'var(--spacing-3xl)',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
            border: '2px solid var(--color-primary)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--spacing-xl)', flexWrap: 'wrap', gap: 'var(--spacing-lg)' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-sm)' }}>
                Overall Progress
              </h3>
              <p style={{ color: 'var(--text-secondary)' }}>
                {progress.completed} of {progress.total} lessons completed
              </p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'var(--bg-elevated)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  border: '8px solid var(--bg-secondary)'
                }}
              >
                <svg style={{ position: 'absolute', width: '120px', height: '120px', transform: 'rotate(-90deg)' }}>
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="var(--bg-elevated)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 52}`}
                    strokeDashoffset={`${2 * Math.PI * 52 * (1 - progress.percentage / 100)}`}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 1s ease' }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--color-primary)" />
                      <stop offset="100%" stopColor="var(--color-secondary)" />
                    </linearGradient>
                  </defs>
                </svg>
                <div style={{ fontSize: '1.75rem', fontWeight: 800, background: 'var(--gradient-cyber)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  {progress.percentage}%
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              width: '100%',
              height: '12px',
              background: 'var(--bg-elevated)',
              borderRadius: 'var(--radius-full)',
              overflow: 'hidden'
            }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${progress.percentage}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{
                height: '100%',
                background: 'var(--gradient-primary)',
                borderRadius: 'var(--radius-full)'
              }}
            />
          </div>
        </motion.div>

        {/* Module Progress */}
        <div style={{ marginBottom: 'var(--spacing-3xl)' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-xl)', textAlign: 'center' }}>
            Module Progress
          </h3>
          <div className="grid grid-2">
            {moduleProgress.map((module, index) => (
              <motion.div
                key={module.id}
                className="glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--spacing-md)' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-xs)' }}>
                      {module.title}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                      {module.completed} / {module.total} lessons
                    </p>
                  </div>
                  <div
                    style={{
                      fontSize: '1.5rem',
                      fontWeight: 800,
                      color: module.color
                    }}
                  >
                    {module.percentage}%
                  </div>
                </div>
                <div
                  style={{
                    width: '100%',
                    height: '8px',
                    background: 'var(--bg-elevated)',
                    borderRadius: 'var(--radius-full)',
                    overflow: 'hidden'
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${module.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    style={{
                      height: '100%',
                      background: module.color,
                      borderRadius: 'var(--radius-full)'
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-xl)', textAlign: 'center' }}>
            <Trophy size={28} style={{ display: 'inline', marginRight: 'var(--spacing-sm)', color: 'var(--color-warning)' }} />
            Achievements
          </h3>
          <div className="grid grid-3">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <motion.div
                  key={achievement.id}
                  className="glass-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  style={{
                    textAlign: 'center',
                    opacity: achievement.unlocked ? 1 : 0.5,
                    filter: achievement.unlocked ? 'none' : 'grayscale(1)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                >
                  {achievement.unlocked && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 'var(--spacing-sm)',
                        right: 'var(--spacing-sm)',
                        width: '12px',
                        height: '12px',
                        background: 'var(--color-success)',
                        borderRadius: '50%',
                        boxShadow: '0 0 10px var(--color-success)'
                      }}
                    />
                  )}
                  <div
                    style={{
                      width: '80px',
                      height: '80px',
                      margin: '0 auto var(--spacing-lg)',
                      background: achievement.unlocked ? `${achievement.color}22` : 'var(--bg-elevated)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: `2px solid ${achievement.unlocked ? achievement.color : 'var(--border-color)'}`
                    }}
                  >
                    <IconComponent size={36} style={{ color: achievement.unlocked ? achievement.color : 'var(--text-tertiary)' }} />
                  </div>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-sm)' }}>
                    {achievement.title}
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    {achievement.description}
                  </p>
                  {achievement.unlocked && (
                    <div style={{ marginTop: 'var(--spacing-md)', color: 'var(--color-success)', fontSize: '0.85rem', fontWeight: 600 }}>
                      ✓ Unlocked
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Progress;
