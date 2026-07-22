'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/lib/store';

export function Logo({ onClick }: { onClick?: () => void }) {
  const setPage = useAppStore((s) => s.setPage);
  const language = useAppStore((s) => s.language);

  const handleClick = () => {
    if (onClick) onClick();
    setPage('home');
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2.5 group"
      aria-label="Meridian Home"
    >
      <motion.div
        whileHover={{ rotate: 12, scale: 1.05 }}
        transition={{ type: 'spring', stiffness: 300 }}
        className="relative w-9 h-9 flex items-center justify-center"
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative z-10"
        >
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop stopColor="oklch(0.82 0.07 75)" />
              <stop offset="0.5" stopColor="oklch(0.6 0.08 60)" />
              <stop offset="1" stopColor="oklch(0.42 0.07 55)" />
            </linearGradient>
          </defs>
          {/* Stylized "M" for Meridian - two peaks representing growth */}
          <path
            d="M4 28V10L12 20L18 12L24 20L32 10V28H28V18L24 24L18 17L12 24L8 18V28H4Z"
            fill="url(#logoGrad)"
          />
        </svg>
        <div className="absolute inset-0 blur-md opacity-40 bg-primary rounded-full" />
      </motion.div>
      <div className="flex flex-col items-start leading-none">
        <span className="text-xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-sans)' }}>
          Meridian
        </span>
        <span className="text-[10px] text-muted-foreground tracking-widest uppercase mt-0.5">
          {language === 'ar' ? 'استشارات' : 'CONSULTING'}
        </span>
      </div>
    </button>
  );
}
