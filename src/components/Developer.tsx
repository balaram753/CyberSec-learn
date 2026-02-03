import { motion } from 'framer-motion';
import { Github, Linkedin, Globe, Instagram, Mail, MapPin, Code, Award } from 'lucide-react';

const Developer = () => {
  const socialLinks = [
    { icon: Github, label: 'GitHub', url: 'https://github.com/balaram753', color: 'var(--text-primary)' },
    { icon: Linkedin, label: 'LinkedIn', url: 'https://linkedin.com/in/chbalaram', color: '#0A66C2' },
    { icon: Globe, label: 'Portfolio', url: 'https://balaram753-portfolio.netlify.app/', color: 'var(--color-primary)' },
    { icon: Instagram, label: 'Instagram', url: 'https://instagram.com/_.roc_ram._', color: '#E4405F' }
  ];

  const skills = [
    'Python & Automation',
    'Cybersecurity',
    'Web Development',
    'Bash',
    'Kali Linux',
    'Network Security',
    'IoT Security',
    'Hardware Security and Design'
  ];

  return (
    <section id="developer" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About the Developer</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto var(--spacing-3xl)', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Meet the creator behind CyberSec Academy
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-3xl)', alignItems: 'start' }}>
          {/* Profile Card */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              textAlign: 'center',
              padding: 'var(--spacing-2xl)',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
              border: '2px solid var(--color-primary)'
            }}
          >
            <img
              src="https://avatars.githubusercontent.com/u/94221033?v=4"
              alt="Balaram"
              style={{
                width: '150px',
                height: '150px',
                borderRadius: '50%',
                border: '4px solid var(--color-primary)',
                margin: '0 auto var(--spacing-lg)',
                boxShadow: 'var(--shadow-glow)'
              }}
            />
            <h3 style={{ fontSize: '1.75rem', marginBottom: 'var(--spacing-sm)' }}>Balaram</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)', fontSize: '1.1rem' }}>
              Full Stack Developer & Cybersecurity Enthusiast
            </p>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)', color: 'var(--text-tertiary)' }}>
              <MapPin size={16} />
              <span>India</span>
            </div>

            {/* Social Links */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
              {socialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      width: '48px',
                      height: '48px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: 'var(--bg-elevated)',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-tertiary)',
                      transition: 'all var(--transition-base)',
                      textDecoration: 'none'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = social.color;
                      e.currentTarget.style.color = social.color;
                      e.currentTarget.style.transform = 'translateY(-4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.color = 'var(--text-tertiary)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    <IconComponent size={20} />
                  </a>
                );
              })}
            </div>

            <a
              href="mailto:balaram753@gmail.com"
              className="btn btn-primary"
              style={{ width: '100%' }}
            >
              <Mail size={18} />
              Get in Touch
            </a>
          </motion.div>

          {/* About & Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xl)' }}
          >
            {/* About */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <Code size={24} style={{ color: 'var(--color-primary)' }} />
                About Me
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 'var(--spacing-md)' }}>
                Hi! I'm Balaram, a passionate developer dedicated to making cybersecurity education accessible to everyone. 
                I believe in learning by doing and created this platform to help aspiring security professionals build real-world skills.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                This platform follows the industry-standard roadmap.sh curriculum, covering everything from fundamentals to advanced 
                topics like penetration testing, incident response, and cloud security. My goal is to provide a comprehensive, 
                hands-on learning experience that prepares you for a career in cybersecurity.
              </p>
            </div>

            {/* Skills */}
            <div className="glass-card">
              <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <Award size={24} style={{ color: 'var(--color-secondary)' }} />
                Tech Stack
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--spacing-md)' }}>
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill}
                    className="badge badge-primary"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    style={{
                      padding: 'var(--spacing-md)',
                      fontSize: '0.9rem',
                      textAlign: 'center',
                      cursor: 'default'
                    }}
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--spacing-md)' }}>
              <div className="glass-card" style={{ textAlign: 'center', padding: 'var(--spacing-lg)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'var(--spacing-xs)' }}>
                  113
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>Hours of Content</div>
              </div>
              <div className="glass-card" style={{ textAlign: 'center', padding: 'var(--spacing-lg)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'var(--spacing-xs)' }}>
                  13
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>Modules</div>
              </div>
              <div className="glass-card" style={{ textAlign: 'center', padding: 'var(--spacing-lg)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 'var(--spacing-xs)' }}>
                  6
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>Phases</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Developer;
