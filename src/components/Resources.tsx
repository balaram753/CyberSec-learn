import { motion } from 'framer-motion';
import { FileText, Video, BookOpen, ExternalLink, Download, Star } from 'lucide-react';
import { resourcesData } from '../data/coursesData';

const Resources = () => {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'PDF':
        return FileText;
      case 'Video':
        return Video;
      case 'Course':
        return Star;
      default:
        return BookOpen;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'PDF':
        return 'var(--color-danger)';
      case 'Video':
        return 'var(--color-accent)';
      case 'Course':
        return 'var(--color-success)';
      default:
        return 'var(--color-primary)';
    }
  };

  return (
    <section id="resources" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Learning Resources</h2>
          <p style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto var(--spacing-3xl)', color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Curated collection of guides, tools, and references to accelerate your learning journey.
          </p>
        </motion.div>

        <div className="grid grid-3">
          {resourcesData.map((resource, index) => {
            const IconComponent = getTypeIcon(resource.type);
            const typeColor = getTypeColor(resource.type);

            return (
              <motion.div
                key={resource.id}
                className="glass-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                style={{ cursor: 'pointer', position: 'relative', overflow: 'hidden' }}
              >
                {/* Type Badge */}
                <div
                  style={{
                    position: 'absolute',
                    top: 'var(--spacing-md)',
                    right: 'var(--spacing-md)',
                    padding: 'var(--spacing-xs) var(--spacing-md)',
                    background: `${typeColor}22`,
                    border: `1px solid ${typeColor}`,
                    borderRadius: 'var(--radius-full)',
                    color: typeColor,
                    fontSize: '0.75rem',
                    fontWeight: 600
                  }}
                >
                  {resource.type}
                </div>

                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    background: `${typeColor}22`,
                    borderRadius: 'var(--radius-lg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 'var(--spacing-lg)'
                  }}
                >
                  <IconComponent size={32} style={{ color: typeColor }} />
                </div>

                <h3 style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-sm)' }}>
                  {resource.title}
                </h3>

                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)', lineHeight: 1.6, fontSize: '0.9rem' }}>
                  {resource.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 'var(--spacing-md)', borderTop: '1px solid var(--border-color)' }}>
                  <span className="badge badge-primary">
                    {resource.category}
                  </span>
                  
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--spacing-xs)',
                      color: typeColor,
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      textDecoration: 'none'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {resource.type === 'PDF' ? (
                      <>
                        <Download size={16} />
                        Download
                      </>
                    ) : (
                      <>
                        <ExternalLink size={16} />
                        Open
                      </>
                    )}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Resources CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            marginTop: 'var(--spacing-3xl)',
            textAlign: 'center'
          }}
        >
          <div
            className="glass-card"
            style={{
              padding: 'var(--spacing-3xl)',
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
              border: '1px solid var(--color-primary)'
            }}
          >
            <BookOpen size={48} style={{ color: 'var(--color-primary)', margin: '0 auto var(--spacing-lg)' }} />
            <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--spacing-md)' }}>
              Want More Resources?
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-xl)', maxWidth: '600px', margin: '0 auto var(--spacing-xl)' }}>
              Join our community to access exclusive guides, video tutorials, and expert-curated content.
            </p>
            <button className="btn btn-primary">
              <Star size={20} />
              Join Community
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Resources;
