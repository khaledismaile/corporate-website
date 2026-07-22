'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowLeft, ExternalLink, Target, Wallet, Users, Megaphone } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { AnimatedSection } from '@/components/shared/animated';
import { cn } from '@/lib/utils';

const projectIcons = [Target, Wallet, Users, Megaphone, Target, Wallet];
const projectImages = [
  '/images/case-1.png',
  '/images/case-2.png',
  '/images/case-3.png',
  '/images/case-4.png',
  '/images/case-5.png',
  '/images/case-6.png',
];

export function ProjectsPage() {
  const { language, setPage } = useAppStore();
  const t = translations[language].projects;
  const homeT = translations[language].home;

  const [filter, setFilter] = useState('all');

  const filters = [
    { id: 'all', label: t.filterAll },
    { id: 'web', label: t.filterWeb },
    { id: 'mobile', label: t.filterMobile },
    { id: 'cloud', label: t.filterCloud },
    { id: 'ai', label: t.filterAI },
  ];

  const filteredItems = filter === 'all'
    ? t.items
    : t.items.filter((_, i) => {
        const categories = ['web', 'mobile', 'cloud', 'ai', 'web', 'mobile'];
        return categories[i] === filter;
      });

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div>
      <PageHeader
        badge={t.title}
        title={t.heading}
        subtitle={t.subtitle}
        bgImage="/images/case-1.png"
      />

      {/* Filter & Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Buttons */}
          <AnimatedSection className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  'px-5 py-2.5 rounded-full text-sm font-medium transition-all',
                  filter === f.id
                    ? 'gradient-bg text-primary-foreground shadow-lg'
                    : 'glass-card text-muted-foreground hover:text-foreground'
                )}
              >
                {f.label}
              </button>
            ))}
          </AnimatedSection>

          {/* Projects Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((project, i) => {
                const Icon = projectIcons[t.items.indexOf(project)] || Target;
                const image = projectImages[t.items.indexOf(project)] || projectImages[0];
                return (
                  <motion.div
                    key={project.title}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
                    whileHover={{ y: -6 }}
                    className="group premium-card rounded-3xl overflow-hidden cursor-pointer border border-border/40"
                  >
                    {/* Project Visual - Image */}
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      {/* Gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                      {/* Icon badge */}
                      <div className="absolute top-4 start-4 w-12 h-12 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:bg-primary/80 transition-colors duration-500">
                        <Icon className="w-6 h-6 text-white" strokeWidth={1.5} />
                      </div>
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="px-5 py-2.5 bg-primary text-primary-foreground backdrop-blur-md rounded-full text-sm font-medium flex items-center gap-2 shadow-lg">
                          {t.viewProject}
                          <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
                        </span>
                      </div>
                      {/* Category badge */}
                      <div className="absolute top-4 end-4 px-3 py-1.5 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-white text-xs font-medium">
                        {project.category}
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                        {project.desc}
                      </p>
                      <div className="flex items-center gap-2 text-primary text-sm font-medium">
                        {t.viewProject}
                        <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 gradient-bg-soft pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { value: '320+', label: language === 'ar' ? 'دراسة حالة' : 'Case Studies' },
                { value: '180+', label: language === 'ar' ? 'شركة ناشئة' : 'Startups' },
                { value: '95%', label: language === 'ar' ? 'نسبة النجاح' : 'Success Rate' },
                { value: '8+', label: language === 'ar' ? 'سنوات خبرة' : 'Years Experience' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card rounded-2xl p-6 text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative cta-bg rounded-3xl p-8 md:p-12 lg:p-16 text-center overflow-hidden">
              <div className="absolute inset-0 grid-pattern opacity-20" />
              <div className="absolute top-0 -end-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float" />

              <div className="relative text-white">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                  {language === 'ar' ? 'مشروعك القادم معنا' : 'Your Next Project With Us'}
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                  {homeT.ctaSubtitle}
                </p>
                <Button
                  onClick={() => setPage('contact')}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-base h-12 px-8 group"
                >
                  {homeT.ctaButton}
                  <ArrowIcon className="w-4 h-4 ms-2 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                </Button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
