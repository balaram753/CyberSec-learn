import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LearningPath from './components/LearningPath';
import Labs from './components/Labs';
import Resources from './components/Resources';
import Progress from './components/Progress';
import Developer from './components/Developer';
import './App.css';

function AppContent() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    // Intersection Observer for section tracking
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
    };
  }, []);

  return (
    <div className="app">
      <Navbar activeSection={activeSection} />
      
      <main className="main-content">
        <Hero />
        <LearningPath />
        <Labs />
        <Resources />
        <Progress />
        <Developer />
      </main>

      {/* Telegram Community Section */}
      <section
        style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(168, 85, 247, 0.15))',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: 'var(--spacing-3xl) 0'
        }}
      >
        <div className="container">
          <div
            className="glass-card"
            style={{
              padding: 'var(--spacing-3xl)',
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
              border: '2px solid var(--color-primary)'
            }}
          >
            <div style={{ fontSize: '3rem', marginBottom: 'var(--spacing-lg)' }}>
              📱
            </div>
            <h2 style={{ fontSize: '2rem', marginBottom: 'var(--spacing-md)' }}>
              Join Our Telegram Community
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: 'var(--spacing-xl)', maxWidth: '700px', margin: '0 auto var(--spacing-xl)' }}>
              Get exclusive resources, updates, tips, and connect with fellow cybersecurity enthusiasts. Stay ahead with the latest security news and learning materials!
            </p>
            <a
              href="https://t.me/+zepV8PdogQYwODk1"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ fontSize: '1.1rem', padding: 'var(--spacing-lg) var(--spacing-2xl)' }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ marginRight: 'var(--spacing-sm)' }}
              >
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121l-6.869 4.326-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.941z"/>
              </svg>
              Join Telegram Channel
            </a>
            <div style={{ marginTop: 'var(--spacing-lg)', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>
              ✨ Free resources • 🔔 Latest updates • 💬 Community support
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: 'var(--bg-secondary)',
          borderTop: '1px solid var(--border-color)',
          padding: 'var(--spacing-3xl) 0',
          marginTop: 'var(--spacing-3xl)'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: 'var(--spacing-3xl)',
              marginBottom: 'var(--spacing-2xl)'
            }}
          >
            <div>
              <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>
                CyberSec Academy
              </h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                Master cybersecurity through hands-on learning. Build skills that matter in today's digital world.
              </p>
            </div>

            <div>
              <h4 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem' }}>Quick Links</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                <li><a href="#home" style={{ color: 'var(--text-secondary)' }}>Home</a></li>
                <li><a href="#learning" style={{ color: 'var(--text-secondary)' }}>Learning Path</a></li>
                <li><a href="#labs" style={{ color: 'var(--text-secondary)' }}>Labs</a></li>
                <li><a href="#resources" style={{ color: 'var(--text-secondary)' }}>Resources</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem' }}>Resources</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Documentation</a></li>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Community</a></li>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Blog</a></li>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Support</a></li>
              </ul>
            </div>

            <div>
              <h4 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1rem' }}>Legal</h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Privacy Policy</a></li>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Terms of Service</a></li>
                <li><a href="#" style={{ color: 'var(--text-secondary)' }}>Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div
            style={{
              paddingTop: 'var(--spacing-xl)',
              borderTop: '1px solid var(--border-color)',
              textAlign: 'center',
              color: 'var(--text-secondary)',
              fontSize: '0.9rem'
            }}
          >
            <p style={{ marginBottom: 'var(--spacing-sm)' }}>
              © 2026 CyberSec Academy. All rights reserved. Built with ❤️ for cybersecurity enthusiasts.
            </p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', marginBottom: 'var(--spacing-sm)' }}>
              Developed by{' '}
              <a
                href="https://balaram753-portfolio.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', fontWeight: 600, textDecoration: 'none' }}
              >
                Balaram
              </a>
              {' '}•{' '}
              <a
                href="https://github.com/balaram753"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}
              >
                GitHub
              </a>
              {' '}•{' '}
              <a
                href="https://linkedin.com/in/chbalaram"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--text-tertiary)', textDecoration: 'none' }}
              >
                LinkedIn
              </a>
            </p>
            <p style={{ fontSize: '0.85rem' }}>
              Join our{' '}
              <a
                href="https://t.me/+zepV8PdogQYwODk1"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: 'var(--color-primary)',
                  textDecoration: 'underline',
                  fontWeight: 600
                }}
              >
                Telegram Community
              </a>
              {' '}for more resources and updates
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
