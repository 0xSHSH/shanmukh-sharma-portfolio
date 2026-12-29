'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const TAGLINES = [
  'Building practical AI applications',
  'Turning ideas into working products',
  'Creating full-stack tools with AI',
  'Exploring intelligent automation',
  'Open to engineering opportunities',
];

export function AnimatedText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % TAGLINES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="text-lg text-muted-foreground"
      >
        {TAGLINES[index]}
      </motion.span>
    </AnimatePresence>
  );
}
