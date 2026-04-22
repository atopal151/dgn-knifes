import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, AtSign, MessageCircle, Globe } from 'lucide-react';

const HERO_BG = 'https://placehold.co/1920x600/1C1209/3B2A1A?text=+';

const SOCIAL_LINKS = [
  { icon: AtSign, href: 'https://instagram.com', label: 'Instagram' },
  { icon: MessageCircle, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Globe, href: 'https://youtube.com', label: 'YouTube' },
];

export default function Contact() {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const mailToHref = `mailto:info@dgnknifes.com?subject=${encodeURIComponent(`${t('contact.mailSubjectPrefix')} ${form.name || '-'}`)}&body=${encodeURIComponent(`${t('contact.form.name')}: ${form.name}\n${t('contact.form.email')}: ${form.email}\n\n${t('contact.form.message')}:\n${form.message}`)}`;

  return (
    <>
      <section className="relative h-[38vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-primary/85" />

        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-heading font-normal text-cream"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            {t('contact.title')}
          </motion.h1>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="block h-[2px] w-[60px] bg-accent mt-4 mx-auto"
          />
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: 'easeOut' }}
            className="font-body text-warm mt-4 max-w-lg mx-auto"
          >
            {t('contact.subtitle')}
          </motion.p>
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="bg-card rounded-[20px] border border-accent/20 p-6 md:p-8"
          >
            <h2 className="font-heading text-2xl text-primary">{t('contact.reachUsTitle')}</h2>
            <p className="font-body text-muted mt-3">{t('contact.reachUsDesc')}</p>

            <div className="mt-6 space-y-4">
              <a
                href="mailto:info@dgnknifes.com"
                className="flex items-center gap-3 text-muted hover:text-primary transition-colors"
              >
                <Mail className="text-accent" size={18} />
                <span className="font-body">info@dgnknifes.com</span>
              </a>
              <a
                href="tel:+905551112233"
                className="flex items-center gap-3 text-muted hover:text-primary transition-colors"
              >
                <Phone className="text-accent" size={18} />
                <span className="font-body">+90 555 111 22 33</span>
              </a>
              <div className="flex items-start gap-3 text-muted">
                <MapPin className="text-accent mt-1" size={18} />
                <span className="font-body">{t('contact.address')}</span>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-cream">
              <h3 className="font-heading text-lg text-primary">{t('contact.socialTitle')}</h3>
              <div className="mt-4 flex items-center gap-3">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-11 h-11 rounded-[20px] border border-accent/30 text-accent hover:bg-accent hover:text-cream transition-colors flex items-center justify-center"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="bg-card rounded-[20px] border border-accent/20 p-6 md:p-8"
          >
            <h2 className="font-heading text-2xl text-primary">{t('contact.formTitle')}</h2>
            <p className="font-body text-muted mt-3">{t('contact.formDesc')}</p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="block mb-2 font-body text-sm text-muted" htmlFor="contact-name">
                  {t('contact.form.name')}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  className="w-full rounded-[20px] border border-accent/30 bg-cream px-4 py-3 font-body text-primary outline-none focus:border-accent"
                  placeholder={t('contact.form.namePlaceholder')}
                />
              </div>
              <div>
                <label className="block mb-2 font-body text-sm text-muted" htmlFor="contact-email">
                  {t('contact.form.email')}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={onChange}
                  className="w-full rounded-[20px] border border-accent/30 bg-cream px-4 py-3 font-body text-primary outline-none focus:border-accent"
                  placeholder={t('contact.form.emailPlaceholder')}
                />
              </div>
              <div>
                <label className="block mb-2 font-body text-sm text-muted" htmlFor="contact-message">
                  {t('contact.form.message')}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={6}
                  className="w-full rounded-[20px] border border-accent/30 bg-cream px-4 py-3 font-body text-primary outline-none focus:border-accent resize-none"
                  placeholder={t('contact.form.messagePlaceholder')}
                />
              </div>
            </div>

            <a
              href={mailToHref}
              className="inline-flex items-center gap-2 mt-6 rounded-[20px] bg-accent hover:bg-accent-hover text-cream font-body font-medium text-sm uppercase tracking-widest px-8 py-3 transition-colors duration-300"
            >
              <Send size={16} />
              {t('contact.form.send')}
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
