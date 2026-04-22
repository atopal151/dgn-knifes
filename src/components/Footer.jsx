import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const NAV_LINKS = [
  { key: 'nav.home', to: '/' },
  { key: 'nav.collection', to: '/collection' },
];

function InstagramIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19.1c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.43z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { Icon: InstagramIcon, href: '#', label: 'Instagram' },
  { Icon: FacebookIcon, href: '#', label: 'Facebook' },
  { Icon: YoutubeIcon, href: '#', label: 'Youtube' },
];

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-heading text-2xl text-cream tracking-wide font-normal">
              DGN KNIFES
            </h3>
            <span className="block h-px w-8 bg-accent mt-2 mx-auto md:mx-0" />
            <p className="font-body text-sm text-warm mt-4 leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.key}
                to={link.to}
                className="font-body text-sm text-warm/60 hover:text-cream tracking-widest uppercase transition-colors duration-300"
              >
                {t(link.key)}
              </Link>
            ))}
          </div>

          <div className="flex items-center justify-center md:justify-end gap-5">
            {SOCIAL_LINKS.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="text-warm/50 hover:text-accent transition-colors duration-300"
              >
                <Icon className="w-[22px] h-[22px]" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-accent/20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-xs text-warm/40">
            &copy; {year} DGN KNIFES. {t('footer.rights')}
          </p>
          <p className="font-body text-xs text-warm/40">
            {t('footer.tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
