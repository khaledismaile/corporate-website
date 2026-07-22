import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from './i18n';

export type PageId = 'home' | 'services' | 'about' | 'projects' | 'clients' | 'contact';

interface AppState {
  currentPage: PageId;
  language: Language;
  setPage: (page: PageId) => void;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      currentPage: 'home',
      language: 'ar',
      setPage: (page) => {
        set({ currentPage: page });
        if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          window.history.replaceState(null, '', `#${page}`);
        }
      },
      setLanguage: (lang) => set({ language: lang }),
      toggleLanguage: () => set((state) => ({ language: state.language === 'ar' ? 'en' : 'ar' })),
    }),
    {
      name: 'vantage-storage',
      partialize: (state) => ({ language: state.language }),
    }
  )
);
