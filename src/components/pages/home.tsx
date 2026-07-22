'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowLeft, Sparkles, Target, Wallet, Users, ShieldCheck, Settings, Megaphone,
  CheckCircle2, FolderKanban, Award, Zap, TrendingUp, Building2,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/shared/animated';

const serviceIcons = [Target, Wallet, Users, ShieldCheck, Settings, Megaphone];

export function HomePage() {
  const { language, setPage } = useAppStore();
  const t = translations[language].home;
  const services = translations[language].services.items;

  const stats = [
    { icon: Building2, value: 180, suffix: '+', label: t.statsClients },
    { icon: FolderKanban, value: 320, suffix: '+', label: t.statsProjects },
    { icon: Award, value: 8, suffix: '+', label: t.statsYears },
    { icon: Users, value: 40, suffix: '+', label: t.statsTeam },
  ];

  const features = [
    t.aboutFeature1, t.aboutFeature2, t.aboutFeature3, t.aboutFeature4
  ];

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden noise-overlay">
        {/* Background image with overlay */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/hero-bg.png"
            alt=""
            className="w-full h-full object-cover opacity-25 dark:opacity-20 saturate-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/75 to-background" />
        </div>
        <div className="absolute inset-0 mesh-bg pointer-events-none" />
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

        {/* Floating orbs - positioned far in corners, very subtle, behind content */}
        <div className="absolute -top-40 -end-40 w-[32rem] h-[32rem] bg-primary/8 rounded-full blur-[140px] animate-float pointer-events-none" style={{ zIndex: 0 }} />
        <div className="absolute -bottom-40 -start-40 w-[30rem] h-[30rem] bg-primary/8 rounded-full blur-[140px] animate-float pointer-events-none" style={{ animationDelay: '2s', zIndex: 0 }} />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative" style={{ zIndex: 10 }}>
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-medium text-primary mb-8"
            >
              <Sparkles className="w-4 h-4" />
              {t.heroBadge}
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]"
            >
              {t.heroTitle}{' '}
              <span className="gradient-text">{t.heroTitleHighlight}</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
            >
              {t.heroSubtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                onClick={() => setPage('services')}
                size="xl"
                className="gradient-bg text-primary-foreground hover:opacity-90 transition-all duration-300 group shimmer-on-hover"
              >
                {t.heroCta1}
                <ArrowIcon className="w-4 h-4 ms-2 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
              </Button>
              <Button
                onClick={() => setPage('contact')}
                size="xl"
                variant="outline"
                className="glass border-border/50 hover:bg-accent hover:border-primary/30 transition-all duration-300"
              >
                {t.heroCta2}
              </Button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-20 max-w-4xl mx-auto"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="glass-card rounded-2xl p-6 text-center group"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                  <CounterValue value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 md:py-32 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Target className="w-4 h-4" />
                {t.aboutTitle}
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
                {t.aboutHeading}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">{t.aboutText1}</p>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">{t.aboutText2}</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                {/* Image with stats overlay */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/about-section.png"
                    alt={language === 'ar' ? 'فريق استشارات الأعمال' : 'Business consulting team'}
                    className="w-full h-[400px] md:h-[480px] object-cover"
                  />
                  {/* Dark overlay for contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                  {/* Stats grid overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { icon: TrendingUp, label: language === 'ar' ? 'نمو متوسط' : 'Avg Growth', value: '+200%' },
                        { icon: Users, label: language === 'ar' ? 'مستشارين' : 'Consultants', value: '40+' },
                        { icon: FolderKanban, label: language === 'ar' ? 'دراسات حالة' : 'Case Studies', value: '320+' },
                        { icon: Award, label: language === 'ar' ? 'سنوات خبرة' : 'Years', value: '8+' },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                          className="bg-white/15 backdrop-blur-md rounded-xl p-3 text-center text-white border border-white/20"
                        >
                          <item.icon className="w-5 h-5 mx-auto mb-1.5 opacity-90" />
                          <div className="text-xl font-bold">{item.value}</div>
                          <div className="text-[10px] opacity-80">{item.label}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute -top-6 -end-6 glass-card rounded-2xl p-4 shadow-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full cta-bg flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold">
                        {language === 'ar' ? 'معتمد' : 'Certified'}
                      </div>
                      <div className="text-xs text-muted-foreground">PMP &reg;</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute inset-0 gradient-bg-soft pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              {t.servicesTitle}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              {t.servicesHeading}
            </h2>
            <p className="text-muted-foreground text-lg">{t.servicesSubtitle}</p>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <StaggerItem key={i}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="group premium-card rounded-2xl p-8 h-full cursor-pointer border border-border/40"
                    onClick={() => setPage('services')}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                      <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {service.desc}
                    </p>
                    <div className="flex items-center gap-2 text-primary text-sm font-medium">
                      {language === 'ar' ? 'اعرف المزيد' : 'Learn more'}
                      <ArrowIcon className="w-4 h-4 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection>
            <div className="relative cta-bg rounded-3xl p-8 md:p-12 lg:p-16 text-center overflow-hidden">
              {/* Background image */}
              <div className="absolute inset-0 pointer-events-none">
                <img
                  src="/images/cta-bg.png"
                  alt=""
                  className="w-full h-full object-cover opacity-25"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[oklch(0.3_0.05_55)]/80 to-[oklch(0.38_0.06_58)]/70" />
              </div>
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0 grid-pattern" />
              </div>
              {/* Floating elements */}
              <div className="absolute top-0 -end-10 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-float" />
              <div className="absolute bottom-0 -start-10 w-60 h-60 bg-white/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '1s' }} />

              <div className="relative text-white">
                <Sparkles className="w-10 h-10 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                  {t.ctaTitle}
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                  {t.ctaSubtitle}
                </p>
                <Button
                  onClick={() => setPage('contact')}
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-base h-12 px-8 group"
                >
                  {t.ctaButton}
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

// Animated counter
function CounterValue({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = value / steps;
          let current = 0;
          const interval = setInterval(() => {
            current += increment;
            if (current >= value) {
              setCount(value);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}
