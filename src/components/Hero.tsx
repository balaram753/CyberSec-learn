import { motion } from 'framer-motion';
import { Shield, Lock, Globe, Terminal, ArrowRight, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToLearning = () => {
    document.getElementById('learning')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      <div className="floating-element floating-element-1" />
      <div className="floating-element floating-element-2" />
      <div className="floating-element floating-element-3" />

      <div className="container">
        <div className="hero-content">
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Sparkles size={16} style={{ color: 'var(--color-primary)' }} />
            <span>Welcome to the Future of Cybersecurity Education</span>
          </motion.div>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Master <span className="gradient-text">Cybersecurity</span>
            <br />
            Protect the Digital World
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Learn ethical hacking, penetration testing, and security best practices from
            industry experts. Build real-world skills through hands-on labs and challenges.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <button className="btn btn-primary" onClick={scrollToLearning}>
              Start Learning
              <ArrowRight size={20} />
            </button>
            <button className="btn btn-outline" onClick={() => document.getElementById('labs')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Labs
              <Terminal size={20} />
            </button>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <div className="hero-stat">
              <motion.span
                className="hero-stat-value"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
              >
                50+
              </motion.span>
              <span className="hero-stat-label">
                <Shield size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                Security Modules
              </span>
            </div>

            <div className="hero-stat">
              <motion.span
                className="hero-stat-value"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.2 }}
              >
                100+
              </motion.span>
              <span className="hero-stat-label">
                <Terminal size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                Hands-on Labs
              </span>
            </div>

            <div className="hero-stat">
              <motion.span
                className="hero-stat-value"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                24/7
              </motion.span>
              <span className="hero-stat-label">
                <Globe size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                Access Anytime
              </span>
            </div>

            <div className="hero-stat">
              <motion.span
                className="hero-stat-value"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1.6 }}
              >
                10K+
              </motion.span>
              <span className="hero-stat-label">
                <Lock size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />
                Active Learners
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
