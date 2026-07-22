'use client';

import { motion } from 'framer-motion';
import {
  Target, Wallet, Users, ShieldCheck, Settings, Megaphone,
  CheckCircle2, ArrowRight, ArrowLeft, Zap, Clock, Award,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/shared/animated';

const serviceIcons = [Target, Wallet, Users, ShieldCheck, Settings, Megaphone];

export function ServicesPage() {
  const { language, setPage } = useAppStore();
  const t = translations[language].services;
  const homeT = translations[language].home;

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  const processSteps = language === 'ar'
    ? [
        { title: 'التشخيص', desc: 'نحلل وضعك الحالي ونحدد التحديات', icon: Target },
        { title: 'التخطيط', desc: 'نضع استراتيجية وحلولاً مخصصة لك', icon: Zap },
        { title: 'التنفيذ', desc: 'نعمل معك على تطبيق الحلول عملياً', icon: Settings },
        { title: 'المتابعة', desc: 'نرصد النتائج ونحسّن الأداء باستمرار', icon: Award },
      ]
    : [
        { title: 'Diagnosis', desc: 'We analyze your current situation and identify challenges', icon: Target },
        { title: 'Planning', desc: 'We create a strategy and customized solutions', icon: Zap },
        { title: 'Execution', desc: 'We work with you to implement solutions practically', icon: Settings },
        { title: 'Follow-up', desc: 'We monitor results and continuously improve performance', icon: Award },
      ];

  return (
    <div>
      <PageHeader
        badge={t.title}
        title={t.heading}
        subtitle={t.subtitle}
        bgImage="/images/about-section.png"
      />

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {t.items.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <StaggerItem key={i}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="group glass-card rounded-3xl p-8 lg:p-10 h-full relative overflow-hidden"
                  >
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="relative">
                      <div className="flex items-start justify-between mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-300">
                          <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <span className="text-5xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                          0{i + 1}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                      <p className="text-muted-foreground leading-relaxed mb-6">
                        {service.desc}
                      </p>

                      <div className="space-y-2.5">
                        {service.features.map((feature, fi) => (
                          <div key={fi} className="flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 gradient-bg-soft pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Clock className="w-4 h-4" />
              {language === 'ar' ? 'كيف نعمل' : 'How We Work'}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              {language === 'ar' ? 'منهجية عملنا' : 'Our Methodology'}
            </h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="glass-card rounded-2xl p-6 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl cta-bg flex items-center justify-center text-white font-bold">
                      {i + 1}
                    </div>
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -end-3 w-6 h-px bg-border -translate-y-1/2" />
                )}
              </motion.div>
            ))}
          </div>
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
                  {homeT.ctaTitle}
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
