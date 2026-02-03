import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface CustomAlertProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  message: string;
  emoji?: string;
}

const CustomAlert = ({ isOpen, onClose, title, message, emoji = '🌚' }: CustomAlertProps) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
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
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'var(--spacing-lg)'
        }}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.8, y: 50 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card"
          style={{
            maxWidth: '500px',
            width: '100%',
            padding: 'var(--spacing-2xl)',
            background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(168, 85, 247, 0.1))',
            border: '2px solid var(--color-primary)',
            position: 'relative',
            textAlign: 'center'
          }}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 'var(--spacing-md)',
              right: 'var(--spacing-md)',
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              padding: 'var(--spacing-sm)',
              borderRadius: 'var(--radius-md)',
              transition: 'all var(--transition-fast)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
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
            <X size={20} />
          </button>

          {/* Emoji/Icon */}
          <div style={{ fontSize: '4rem', marginBottom: 'var(--spacing-lg)' }}>
            {emoji}
          </div>

          {/* Title */}
          <h2 style={{ 
            fontSize: '1.75rem', 
            marginBottom: 'var(--spacing-md)',
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            {title}
          </h2>

          {/* Message */}
          <p style={{ 
            color: 'var(--text-secondary)', 
            lineHeight: 1.8,
            fontSize: '1.1rem',
            marginBottom: 'var(--spacing-xl)',
            whiteSpace: 'pre-line'
          }}>
            {message}
          </p>

          {/* OK Button */}
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ 
              width: '100%',
              fontSize: '1.1rem',
              padding: 'var(--spacing-lg)'
            }}
          >
            Got it! 😎
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CustomAlert;
