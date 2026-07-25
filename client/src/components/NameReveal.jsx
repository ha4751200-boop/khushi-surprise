import { motion } from 'framer-motion';

export default function NameReveal({ name }) {
  const letters = Array.from(name);

  return (
    <div className="name-reveal-wrapper">
      <motion.span
        className="name-orbit"
        animate={{ rotate: [0, 360], scale: [0.97, 1.03, 0.97] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="name-reveal"
        aria-label={name}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0, scale: [1, 1.01, 1], filter: ['blur(3px)', 'blur(0px)'] }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {letters.map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            className="name-letter"
            initial={{ opacity: 0, y: 18, scale: 0.8 }}
            animate={{ opacity: 1, y: [0, -4, 0], scale: [1, 1.08, 1], rotate: [0, -2, 0] }}
            transition={{ delay: index * 0.08, duration: 0.6, ease: 'easeOut', repeat: Infinity, repeatDelay: 2.8 }}
          >
            {letter}
          </motion.span>
        ))}
        <motion.span className="name-glow" animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.75, 0.35] }} transition={{ duration: 2.4, repeat: Infinity }} />
      </motion.div>
      <motion.span className="name-sparkle" animate={{ y: [0, -6, 0], opacity: [0.6, 1, 0.6] }} transition={{ duration: 2.2, repeat: Infinity }}>
        ✨
      </motion.span>
    </div>
  );
}
