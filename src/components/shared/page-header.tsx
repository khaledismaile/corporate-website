'use client';

import { motion } from 'framer-motion';
import { type ReactNode } from 'react';

interface PageHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
  bgImage?: string;
}

export function PageHeader({ badge, title, subtitle, children, bgImage }: PageHeaderProps) {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden noise-overlay">
      {/* Background image with overlay */}
      {bgImage && (
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={bgImage}
            alt=""
            className="w-full h-full object-cover opacity-15 dark:opacity-12 saturate-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background" />
        </div>
      )}
      <div className="absolute inset-0 mesh-bg pointer-events-none" />
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />
      
      {/* Decorative orbs - far in corners, very subtle, behind content */}
      <div className="absolute -top-40 -end-40 w-[32rem] h-[32rem] bg-primary/8 rounded-full blur-[140px] animate-float pointer-events-none" style={{ zIndex: 0 }} />
      <div className="absolute -bottom-40 -start-40 w-[30rem] h-[30rem] bg-primary/8 rounded-full blur-[140px] pointer-events-none" style={{ zIndex: 0 }} />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative" style={{ zIndex: 10 }}>
        <div className="max-w-3xl mx-auto text-center">
          {badge && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              {badge}
            </motion.div>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6"
          >
            <span className="gradient-text">{title}</span>
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            >
              {subtitle}
            </motion.p>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
