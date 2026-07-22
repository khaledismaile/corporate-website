'use client';

import { motion } from 'framer-motion';
import { Quote, Star, ArrowRight, ArrowLeft, Users, Award, Heart, TrendingUp } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/shared/animated';

const partnerNames = ['TechStart', 'Shift', 'Delivery', 'PayLoop', 'GrowUp', 'NextBid', 'FundHub', 'ScaleX'];

export function ClientsPage() {
  const { language, setPage } = useAppStore();
  const t = translations[language].clients;
  const homeT = translations[language].home;

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  const stats = [
    { icon: Users, value: '180+', label: language === 'ar' ? 'شركة ناشئة' : 'Startups' },
    { icon: Award, value: '15+', label: language === 'ar' ? 'جائزة وشهادة' : 'Awards' },
    { icon: Heart, value: '95%', label: language === 'ar' ? 'رضا المؤسسين' : 'Founder Satisfaction' },
    { icon: TrendingUp, value: '200%', label: language === 'ar' ? 'متوسط النمو' : 'Average Growth' },
  ];

  return (
    <div>
      <PageHeader
        badge={t.title}
        title={t.heading}
        subtitle={t.subtitle}
        bgImage="/images/cta-bg.png"
      />

      {/* Stats */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 text-center"
              >
                <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Logos */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 gradient-bg-soft pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              {t.partnersTitle}
            </h2>
            <p className="text-muted-foreground text-lg">
              {language === 'ar'
                ? 'نفخر بشراكاتنا مع نخبة من الشركات الرائدة'
                : 'We are proud of our partnerships with leading companies'}
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {partnerNames.map((name, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="glass-card rounded-2xl p-8 flex items-center justify-center h-32"
                >
                  <span className="text-xl md:text-2xl font-bold text-muted-foreground hover:text-primary transition-colors">
                    {name}
                  </span>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Quote className="w-4 h-4" />
              {language === 'ar' ? 'آراء' : 'Reviews'}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              {t.testimonialsTitle}
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {t.testimonials.map((testimonial, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-3xl p-8 h-full relative"
                >
                  {/* Quote icon */}
                  <div className="absolute top-6 end-6 text-primary/10">
                    <Quote className="w-12 h-12" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, si) => (
                      <Star key={si} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-muted-foreground leading-relaxed mb-8 relative z-10">
                    "{testimonial.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full cta-bg blur-sm opacity-50" />
                      <div className="relative w-12 h-12 rounded-full cta-bg flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                    </div>
                    <div>
                      <div className="font-bold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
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
                <Users className="w-10 h-10 mx-auto mb-6 opacity-90" />
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                  {language === 'ar' ? 'كن عميلنا القادم' : 'Be Our Next Client'}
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
