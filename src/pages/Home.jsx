import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Hammer, Globe, Package, TreePine } from 'lucide-react';
import products from '../data/products';
import ProductModal from '../components/ProductModal';

const HERO_BG = 'https://placehold.co/1920x1080/1C1209/3B2A1A?text=+';

const CATEGORY_LABELS = {
  mutfak: 'collection.filterMutfak',
  av: 'collection.filterAv',
  koleksiyon: 'collection.filterKoleksiyon',
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

/* ───────────────────── Copper Ornament ───────────────────── */

function CopperLine({ centered = true }) {
  return (
    <span
      className={`block h-[2px] w-[60px] bg-accent mt-4 ${
        centered ? 'mx-auto' : ''
      }`}
    />
  );
}

/* ───────────────────── Hero ───────────────────── */

function Hero() {
  const { t } = useTranslation();

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      <div className="absolute inset-0 bg-primary/85" />

      <motion.div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={fadeUpItem}
          className="font-body text-accent uppercase tracking-[0.1em] text-xs md:text-sm mb-6"
        >
          {t('hero.badge')}
        </motion.p>

        <motion.h1
          variants={fadeUpItem}
          className="font-heading font-normal text-cream leading-tight"
          style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}
        >
          {t('hero.title')}
        </motion.h1>

        <motion.p
          variants={fadeUpItem}
          className="font-body text-warm text-base md:text-lg max-w-xl mx-auto mt-6"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.div variants={fadeUpItem}>
          <Link to="/collection">
            <motion.span
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block rounded-[20px] mt-10 bg-accent hover:bg-accent-hover text-cream font-body font-medium text-sm uppercase tracking-widest px-10 py-4 transition-colors duration-300"
            >
              {t('hero.cta')}
            </motion.span>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ───────────────── Featured Products ──────────────── */

function FeaturedProducts({ onOpen }) {
  const { t } = useTranslation();
  const featured = products.filter((p) => p.featured);

  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="h-px w-full bg-accent/30" />
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 pt-16 md:pt-24">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2
            className="font-heading font-normal text-primary"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            {t('collection.title')}
          </h2>
          <CopperLine />
          <p className="font-body text-muted mt-4 max-w-lg mx-auto">
            {t('collection.subtitle')}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={onOpen} />
          ))}
        </motion.div>

        <div className="text-center mt-14">
          <Link to="/collection">
            <motion.span
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block rounded-[20px] border-[1.5px] border-accent text-accent hover:bg-accent hover:text-cream font-body font-medium text-sm uppercase tracking-widest px-10 py-4 transition-colors duration-300"
            >
              {t('collection.viewDetail')}
            </motion.span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onOpen }) {
  const { t } = useTranslation();

  return (
    <motion.div
      variants={fadeUpItem}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="bg-card rounded-[20px] overflow-hidden border border-transparent hover:border-accent transition-all duration-300 group cursor-pointer"
      onClick={() => onOpen(product)}
      onKeyDown={(event) => event.key === 'Enter' && onOpen(product)}
      role="button"
      tabIndex={0}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={t(product.nameKey)}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
        />
        <span className="absolute top-4 left-4 bg-accent text-cream font-body text-[11px] uppercase tracking-[0.1em] px-3 py-1">
          {t(CATEGORY_LABELS[product.category])}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-heading font-normal text-xl text-primary">
          {t(product.nameKey)}
        </h3>
        <p className="font-body text-sm text-muted mt-2 line-clamp-2">
          {t(product.descKey)}
        </p>
        <div className="flex items-center gap-5 mt-4 pt-4 border-t border-cream">
          <div className="flex items-center gap-1.5">
            <Package size={14} strokeWidth={1.5} className="text-accent" />
            <span className="font-body text-xs text-warm">{product.material}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <TreePine size={14} strokeWidth={1.5} className="text-accent" />
            <span className="font-body text-xs text-warm">{product.handleMaterial}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────── Craftsmanship Banner ─────────────── */

const STATS = [
  { icon: Award, valueKey: 'craftsmanship.stat1_value', labelKey: 'craftsmanship.stat1_label' },
  { icon: Hammer, valueKey: 'craftsmanship.stat2_value', labelKey: 'craftsmanship.stat2_label' },
  { icon: Globe, valueKey: 'craftsmanship.stat3_value', labelKey: 'craftsmanship.stat3_label' },
];

function CraftsmanshipBanner() {
  const { t } = useTranslation();

  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <h2
            className="font-heading font-normal text-cream leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            {t('craftsmanship.title')}
          </h2>
          <CopperLine centered={false} />
          <p className="font-body text-warm mt-6 max-w-md">
            {t('craftsmanship.description')}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 gap-6"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {STATS.map(({ icon: Icon, valueKey, labelKey }) => (
            <motion.div
              key={valueKey}
              variants={fadeUpItem}
              className="text-center"
            >
              <Icon className="w-8 h-8 text-accent mx-auto mb-4" strokeWidth={1.5} />
              <p className="font-heading font-normal text-2xl md:text-3xl text-cream">
                {t(valueKey)}
              </p>
              <p className="font-body text-xs text-warm uppercase tracking-[0.1em] mt-1">
                {t(labelKey)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────── Home Page ─────────────────── */

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      <Hero />
      <FeaturedProducts onOpen={setSelectedProduct} />
      <CraftsmanshipBanner />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
