import React from 'react';
import { motion } from 'framer-motion';

export const BorderBeam = ({
  size = 200,
  duration = 8,
  delay = 0,
  colorFrom = '#6366f1',
  colorTo = '#eab308',
  className = '',
  borderWidth = 1.5,
}) => {
  return (
    <div
      style={{
        '--size': `${size}px`,
        '--duration': `${duration}s`,
        '--delay': `${delay}s`,
        '--border-width': `${borderWidth}px`,
        '--color-from': colorFrom,
        '--color-to': colorTo,
      }}
      className={`pointer-events-none absolute inset-0 rounded-[inherit] border-[length:var(--border-width)] border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)] ${className}`}
    >
      <motion.div
        className="absolute aspect-square w-[var(--size)] bg-gradient-to-l from-[var(--color-from)] via-[var(--color-to)] to-transparent"
        style={{
          offsetAnchor: 'calc(var(--size) / 2) calc(var(--size) / 2)',
          offsetPath: 'rect(0 auto auto 0 round calc(var(--border-width) * 4))',
        }}
        animate={{
          offsetDistance: ['0%', '100%'],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration,
          delay,
        }}
      />
    </div>
  );
};

export default BorderBeam;
