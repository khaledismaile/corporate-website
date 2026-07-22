'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { Moon, Sun, Languages, Menu, X } from 'lucide-react';
import { useAppStore, type PageId } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Logo } from '@/components/shared/logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const { currentPage, setPage, language, toggleLanguage } = useAppStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.home },
    { id: 'services', label: t.services },
    { id: 'about', label: t.about },
    { id: 'projects', label: t.projects },
    { id: 'clients', label: t.clients },
    { id: 'contact', label: t.contact },
  ];

  const handleNavClick = (page: PageId) => {
    setPage(page);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'glass shadow-lg shadow-black/5 border-b border-border/30'
          : 'bg-transparent'
      )}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'relative px-4 py-2 text-sm font-medium transition-colors group',
                  currentPage === item.id
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute inset-0 bg-primary/8 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {/* Gold underline indicator */}
                <span
                  className={cn(
                    'absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-0.5 bg-primary rounded-full transition-all duration-300',
                    currentPage === item.id ? 'w-6 opacity-100' : 'w-0 opacity-0 group-hover:w-4 group-hover:opacity-50'
                  )}
                />
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300"
              aria-label="Toggle language"
            >
              <Languages className="w-4 h-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">{language === 'ar' ? 'EN' : 'ع'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300"
              aria-label="Toggle theme"
              suppressHydrationWarning
            >
              <Sun className="w-5 h-5 hidden dark:block" strokeWidth={1.5} />
              <Moon className="w-5 h-5 block dark:hidden" strokeWidth={1.5} />
            </button>

            {/* CTA Button */}
            <Button
              onClick={() => handleNavClick('contact')}
              className="hidden md:flex gradient-bg text-primary-foreground hover:opacity-90 transition-all duration-300 shimmer-on-hover"
              size="sm"
            >
              {t.getStarted}
            </Button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-300"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden overflow-hidden"
            >
              <div className="py-4 space-y-1 glass-card rounded-2xl mt-2 p-3">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(item.id)}
                    className={cn(
                      'block w-full text-start px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                      currentPage === item.id
                        ? 'text-primary bg-primary/10'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    )}
                  >
                    {item.label}
                  </motion.button>
                ))}
                <Button
                  onClick={() => handleNavClick('contact')}
                  className="w-full mt-2 gradient-bg text-primary-foreground"
                >
                  {t.getStarted}
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
