'use client';

import { useEffect } from 'react';
import { useAppStore } from '@/lib/store';

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useAppStore((state) => state.language);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = language;
    html.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  return <>{children}</>;
}
