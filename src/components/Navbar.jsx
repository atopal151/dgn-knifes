import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.collection', to: '/collection' },
  { key: 'nav.contact', to: '/contact' },
];

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'tr' ? 'en' : 'tr');
  };

  const isTr = i18n.language === 'tr';

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out ${
        scrolled
          ? 'bg-primary/95 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex flex-col items-start group">
            <span className="font-heading text-2xl text-cream tracking-wide">
              DGN KNIFES
            </span>
            <span className="block h-px w-8 bg-accent mt-1" />
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.key}
                  to={link.to}
                  className={`relative font-body text-sm tracking-widest uppercase transition-colors duration-300 group ${
                    isActive ? 'text-cream' : 'text-cream/80 hover:text-cream'
                  }`}
                >
                  {t(link.key)}
                  <span
                    className={`absolute -bottom-1 left-0 h-[2px] w-full bg-accent origin-left transition-transform duration-200 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLang}
              className="hidden md:flex items-center gap-1 rounded-[20px] px-3 py-1 font-body text-sm tracking-widest"
            >
              <span className={`transition-colors duration-300 ${isTr ? 'text-accent font-medium' : 'text-cream/50'}`}>
                TR
              </span>
              <span className="text-cream/30 mx-0.5">|</span>
              <span className={`transition-colors duration-300 ${!isTr ? 'text-accent font-medium' : 'text-cream/50'}`}>
                EN
              </span>
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden text-cream rounded-[20px] p-1"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="md:hidden overflow-hidden bg-primary/95 backdrop-blur-sm border-t border-accent/20"
          >
            <div className="flex flex-col items-center gap-6 py-8">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.key}
                  to={link.to}
                  className="font-body text-base text-cream/80 hover:text-cream tracking-widest uppercase transition-colors duration-300"
                >
                  {t(link.key)}
                </Link>
              ))}

              <button
                onClick={toggleLang}
                className="flex items-center gap-2 rounded-[20px] px-3 py-1 font-body text-base tracking-widest mt-2"
              >
                <span className={`transition-colors duration-300 ${isTr ? 'text-accent font-medium' : 'text-cream/50'}`}>
                  TR
                </span>
                <span className="text-cream/30">|</span>
                <span className={`transition-colors duration-300 ${!isTr ? 'text-accent font-medium' : 'text-cream/50'}`}>
                  EN
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
