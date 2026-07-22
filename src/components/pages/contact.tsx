'use client';

import { motion } from 'framer-motion';
import {
  Mail, Phone, MapPin, Clock, Send, MessageSquare, User, Calendar,
  Twitter, Linkedin, Github, Facebook, CheckCircle2,
} from 'lucide-react';
import { useState } from 'react';
import { useAppStore } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { PageHeader } from '@/components/shared/page-header';
import { AnimatedSection } from '@/components/shared/animated';
import { useToast } from '@/hooks/use-toast';

export function ContactPage() {
  const { language } = useAppStore();
  const t = translations[language].contact;
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const contactInfo = [
    { icon: MapPin, label: t.infoAddress, value: t.infoAddressValue },
    { icon: Phone, label: t.infoPhone, value: '+966 11 234 5678', dir: 'ltr' as const },
    { icon: Mail, label: t.infoEmail, value: 'hello@meridian.consulting', dir: 'ltr' as const },
    { icon: Clock, label: t.infoHours, value: t.infoHoursValue },
  ];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setLoading(false);
    toast({
      title: language === 'ar' ? 'تم الإرسال!' : 'Sent!',
      description: t.formSuccess,
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <div>
      <PageHeader
        badge={t.title}
        title={t.heading}
        subtitle={t.subtitle}
        bgImage="/images/contact-bg.png"
      />

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Contact Info */}
            <AnimatedSection className="lg:col-span-2 space-y-6">
              <div className="glass-card rounded-3xl p-8">
                <h3 className="text-2xl font-bold mb-6">{t.infoTitle}</h3>
                <div className="space-y-5">
                  {contactInfo.map((info, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">{info.label}</div>
                        <div className="font-medium" dir={info.dir}>{info.value}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="glass-card rounded-3xl p-8">
                <h3 className="font-bold mb-4">{t.followUs}</h3>
                <div className="flex gap-3">
                  {[Twitter, Linkedin, Github, Facebook].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-11 h-11 rounded-xl bg-accent text-accent-foreground hover:gradient-bg hover:text-primary-foreground flex items-center justify-center transition-all hover:scale-110"
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Decorative card */}
              <div className="relative cta-bg rounded-3xl p-8 overflow-hidden">
                <div className="absolute inset-0 grid-pattern opacity-20" />
                <div className="absolute -top-10 -end-10 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-float" />
                <div className="relative text-white">
                  <Calendar className="w-8 h-8 mb-4 opacity-90" />
                  <h3 className="font-bold text-lg mb-2">
                    {language === 'ar' ? 'احجز اجتماعاً' : 'Book a Meeting'}
                  </h3>
                  <p className="text-sm text-white/90 mb-4">
                    {language === 'ar'
                      ? 'حدد موعداً لمناقشة مشروعك بالتفصيل'
                      : 'Schedule a meeting to discuss your project'}
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Contact Form */}
            <AnimatedSection delay={0.2} className="lg:col-span-3">
              <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 lg:p-10 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{t.formTitle}</h3>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">{t.formName}</Label>
                    <div className="relative">
                      <User className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="name"
                        required
                        className="ps-10 bg-background/50"
                        placeholder={language === 'ar' ? 'اسمك الكامل' : 'Your full name'}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{t.formEmail}</Label>
                    <div className="relative">
                      <Mail className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        required
                        className="ps-10 bg-background/50"
                        placeholder="email@example.com"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t.formPhone}</Label>
                    <div className="relative">
                      <Phone className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="phone"
                        type="tel"
                        className="ps-10 bg-background/50"
                        placeholder="+966 5x xxx xxxx"
                        dir="ltr"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subject">{t.formSubject}</Label>
                    <div className="relative">
                      <MessageSquare className="absolute top-1/2 -translate-y-1/2 start-3 w-4 h-4 text-muted-foreground" />
                      <Input
                        id="subject"
                        required
                        className="ps-10 bg-background/50"
                        placeholder={language === 'ar' ? 'موضوع رسالتك' : 'Your subject'}
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">{t.formMessage}</Label>
                  <Textarea
                    id="message"
                    required
                    rows={6}
                    className="bg-background/50 resize-none"
                    placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  size="lg"
                  className="w-full gradient-bg text-primary-foreground hover:opacity-90 transition-opacity text-base h-12 group"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                  ) : (
                    <>
                      <Send className="w-4 h-4 me-2 group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1" />
                      {t.formSubmit}
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  {language === 'ar'
                    ? 'نرد عادةً خلال 24 ساعة'
                    : 'We typically reply within 24 hours'}
                </p>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section className="pb-16 md:pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden glass-card">
              <div className="absolute inset-0 mesh-bg" />
              <div className="absolute inset-0 grid-pattern opacity-40" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="relative inline-block mb-4">
                    <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse" />
                    <div className="relative w-16 h-16 rounded-full cta-bg flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg mb-1">{t.infoAddressValue}</h3>
                  <p className="text-sm text-muted-foreground">
                    {language === 'ar' ? 'موقعنا على الخريطة' : 'Our location on the map'}
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
