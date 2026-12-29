'use client';

import { MotionConfig } from 'framer-motion';

// Drops movement for visitors whose device asks for reduced motion.
const MotionProvider = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);

export default MotionProvider;
