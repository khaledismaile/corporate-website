'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Twitter, Linkedin, Github, Facebook, Send } from 'lucide-react';
import { useAppStore, type PageId } from '@/lib/store';
import { translations } from '@/lib/i18n';
import { Logo } from '@/components/shared/logo';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function Footer() {
  const { language, setPage } = useAppStore();
  const t = translations[language].footer;
  const { toast } = useToast();

  const navLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: translations[language].nav.home },
    { id: 'services', label: translations[language].nav.services },
    { id: 'about', label: translations[language].nav.about },
    { id: 'projects', label: translations[language].nav.projects },
    { id: 'clients', label: translations[language].nav.clients },
    { id: 'contact', label: translations[language].nav.contact },
  ];

  const services = translations[language].services.items.slice(0, 5).map(s => s.title);

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast({
      title: language === 'ar' ? 'تم الاشتراك!' : 'Subscribed!',
      description: language === 'ar' ? 'شكراً لاشتراكك في نشرتنا البريدية.' : 'Thank you for subscribing to our newsletter.',
    });
    (e.target as HTMLFormElement).reset();
  };

  return (
    <footer className="relative mt-auto border-t border-border/50">
      <div className="absolute inset-0 mesh-bg opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <Logo />
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              {t.tagline}
            </p>
            <div className="flex gap-2">
              {[Twitter, Linkedin, Github, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all hover:scale-110"
                  aria-label="Social link"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-semibold mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => setPage(link.id)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className="font-semibold mb-4">{t.services}</h3>
            <ul className="space-y-2.5">
              {services.map((service, i) => (
                <li key={i}>
                  <button
                    onClick={() => setPage('services')}
                    className="text-start text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <div>
              <h3 className="font-semibold mb-4">{t.newsletter}</h3>
              <p className="text-sm text-muted-foreground mb-3">{t.newsletterText}</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t.newsletterPlaceholder}
                  required
                  className="bg-background/50"
                />
                <Button type="submit" size="icon" className="gradient-bg text-primary-foreground shrink-0">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{translations[language].contact.infoAddressValue}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground" dir="ltr">
                <Phone className="w-4 h-4 text-primary" />
                <span>+966 11 234 5678</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground" dir="ltr">
                <Mail className="w-4 h-4 text-primary" />
                <span>hello@meridian.consulting</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">{t.rights}</p>
          <div className="flex gap-6">
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t.privacy}
            </button>
            <button className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {t.terms}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
