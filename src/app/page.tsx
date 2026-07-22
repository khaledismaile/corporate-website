'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore, type PageId } from '@/lib/store';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { HomePage } from '@/components/pages/home';
import { ServicesPage } from '@/components/pages/services';
import { AboutPage } from '@/components/pages/about';
import { ProjectsPage } from '@/components/pages/projects';
import { ClientsPage } from '@/components/pages/clients';
import { ContactPage } from '@/components/pages/contact';

export default function Home() {
  const { currentPage, language, setPage } = useAppStore();

  useEffect(() => {
    // Sync with URL hash on mount
    const hash = window.location.hash.replace('#', '') as PageId;
    const validPages: PageId[] = ['home', 'services', 'about', 'projects', 'clients', 'contact'];
    if (hash && validPages.includes(hash)) {
      setPage(hash);
    }
  }, [setPage]);

  // Update document direction based on language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const pageComponents = {
    home: HomePage,
    services: ServicesPage,
    about: AboutPage,
    projects: ProjectsPage,
    clients: ClientsPage,
    contact: ContactPage,
  };

  const ActivePage = pageComponents[currentPage];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <ActivePage />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
