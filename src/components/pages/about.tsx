'use client';

import { motion } from 'framer-motion';
import {
  Target, Eye, Heart, Lightbulb, Shield, Handshake, Award,
  ArrowRight, ArrowLeft, Linkedin, Twitter, Sparkles,
} from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/shared/page-header';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/shared/animated';

const valueIcons = [Lightbulb, Award, Handshake, Shield];

export function AboutPage() {
  const { language, setPage } = useAppStore();
  const t = translations[language].about;
  const homeT = translations[language].home;

  const ArrowIcon = language === 'ar' ? ArrowLeft : ArrowRight;

  const milestones = language === 'ar'
    ? [
        { year: '2015', title: 'التأسيس', desc: 'بدأت Vantage كشركة ناشئة برؤية واضحة' },
        { year: '2018', title: 'التوسع', desc: 'فتحنا مكتبنا الثاني ووسعنا فريقنا' },
        { year: '2021', title: 'النمو', desc: 'وصلنا لـ 100 مشروع ناجح' },
        { year: '2025', title: 'الريادة', desc: 'أصبحنا من الرواد في الحلول الرقمية' },
      ]
    : [
        { year: '2015', title: 'Founded', desc: 'Vantage started as a startup with a clear vision' },
        { year: '2018', title: 'Expansion', desc: 'We opened our second office and expanded our team' },
        { year: '2021', title: 'Growth', desc: 'We reached 100 successful projects' },
        { year: '2025', title: 'Leadership', desc: 'We became leaders in digital solutions' },
      ];

  return (
    <div>
      <PageHeader
        badge={t.title}
        title={t.heading}
        subtitle={t.subtitle}
        bgImage="/images/about-story.png"
      />

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                {t.storyTitle}
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
                {language === 'ar' ? 'رحلتنا من الفكرة إلى الريادة' : 'Our journey from idea to leadership'}
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">{t.storyText1}</p>
              <p className="text-muted-foreground text-lg leading-relaxed">{t.storyText2}</p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                {/* Story image */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl mb-6">
                  <img
                    src="/images/about-story.png"
                    alt={language === 'ar' ? 'فريق ميريديان في اجتماع' : 'Meridian team in a meeting'}
                    className="w-full h-64 md:h-72 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                {/* Timeline card */}
                <div className="gradient-border p-8 rounded-3xl">
                  <h3 className="font-bold text-xl mb-6">
                    {language === 'ar' ? 'محطات رئيسية' : 'Key Milestones'}
                  </h3>
                  <div className="space-y-6">
                    {milestones.map((m, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex gap-4"
                      >
                        <div className="flex flex-col items-center">
                          <div className="w-12 h-12 rounded-full cta-bg flex items-center justify-center text-white font-bold text-sm shrink-0">
                            {m.year.slice(-2)}
                          </div>
                          {i < milestones.length - 1 && (
                            <div className="w-px h-full bg-border mt-2 flex-1" />
                          )}
                        </div>
                        <div className="pt-2 pb-6">
                          <div className="text-sm text-primary font-semibold mb-1">{m.year}</div>
                          <h4 className="font-bold mb-1">{m.title}</h4>
                          <p className="text-sm text-muted-foreground">{m.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 gradient-bg-soft pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <AnimatedSection>
              <div className="glass-card rounded-3xl p-8 lg:p-10 h-full">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{t.missionTitle}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{t.missionText}</p>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.15}>
              <div className="glass-card rounded-3xl p-8 lg:p-10 h-full">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Eye className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{t.visionTitle}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{t.visionText}</p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              {t.valuesTitle}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
              {language === 'ar' ? 'المبادئ التي توجّهنا' : 'Principles That Guide Us'}
            </h2>
          </AnimatedSection>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.values.map((value, i) => {
              const Icon = valueIcons[i];
              return (
                <StaggerItem key={i}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="group glass-card rounded-2xl p-6 text-center h-full"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary transition-all duration-300">
                      <Icon className="w-7 h-7 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 gradient-bg-soft pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <AnimatedSection className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Award className="w-4 h-4" />
              {language === 'ar' ? 'فريقنا' : 'Our Team'}
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              {t.teamTitle}
            </h2>
            <p className="text-muted-foreground text-lg">{t.teamSubtitle}</p>
          </AnimatedSection>

          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.team.map((member, i) => (
              <StaggerItem key={i}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="group glass-card rounded-3xl p-6 text-center h-full"
                >
                  <div className="relative w-28 h-28 mx-auto mb-5">
                    <div className="absolute inset-0 rounded-full cta-bg blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
                    <div className="relative w-28 h-28 rounded-full cta-bg flex items-center justify-center text-white text-3xl font-bold">
                      {member.name.charAt(0)}
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-xs text-muted-foreground mb-4">{member.bio}</p>
                  <div className="flex justify-center gap-2">
                    {[Linkedin, Twitter].map((Icon, si) => (
                      <a
                        key={si}
                        href="#"
                        className="w-8 h-8 rounded-lg bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all"
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    ))}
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
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                  {language === 'ar' ? 'انضم لرحلتنا' : 'Join Our Journey'}
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                  {language === 'ar'
                    ? 'كن جزءاً من فريقنا أو تعرف على كيف يمكننا مساعدتك'
                    : 'Be part of our team or learn how we can help you'}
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
