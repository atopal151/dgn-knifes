import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, TreePine, Sword } from 'lucide-react';
import products from '../data/products';
import ProductModal from '../components/ProductModal';

const HERO_BG = 'https://placehold.co/1920x600/1C1209/3B2A1A?text=+';

const FILTERS = [
  { key: 'collection.filterAll', value: 'all' },
  { key: 'collection.filterMutfak', value: 'mutfak' },
  { key: 'collection.filterAv', value: 'av' },
  { key: 'collection.filterKoleksiyon', value: 'koleksiyon' },
];

const CATEGORY_LABELS = {
  mutfak: 'collection.filterMutfak',
  av: 'collection.filterAv',
  koleksiyon: 'collection.filterKoleksiyon',
};

/* ───────────────────── Page Header ───────────────────── */

function PageHeader() {
  const { t } = useTranslation();

  return (
    <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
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
          {t('collection.title')}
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
          {t('collection.subtitle')}
        </motion.p>
      </div>
    </section>
  );
}

/* ───────────────────── Filter Bar ───────────────────── */

function FilterBar({ active, onChange }) {
  const { t } = useTranslation();

  return (
    <div className="sticky top-20 z-40 bg-primary">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex items-center justify-center gap-3 flex-wrap">
        {FILTERS.map(({ key, value }) => {
          const isActive = active === value;
          return (
            <button
              key={value}
              onClick={() => onChange(value)}
              className={`rounded-[20px] font-body font-medium text-sm uppercase tracking-widest px-5 py-2 border-[1.5px] transition-all duration-300 ${
                isActive
                  ? 'bg-accent border-accent text-cream'
                  : 'bg-transparent border-accent/50 text-cream/80 hover:border-accent hover:text-cream'
              }`}
            >
              {t(key)}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────────── Product Card ───────────────────── */

function ProductCard({ product, onOpen }) {
  const { t } = useTranslation();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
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

        <p className="font-body text-sm text-muted mt-2 line-clamp-3">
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

/* ───────────────────── Empty State ───────────────────── */

function EmptyState() {
  const { t } = useTranslation();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="col-span-full flex flex-col items-center justify-center py-24 text-center"
    >
      <Sword className="w-16 h-16 text-accent/40 mb-6" strokeWidth={1} />
      <p className="font-body text-muted text-lg">
        {t('collection.emptyState')}
      </p>
    </motion.div>
  );
}

/* ───────────────────── Collection Page ───────────────────── */

export default function Collection() {
  const [filter, setFilter] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filtered = filter === 'all'
    ? products
    : products.filter((p) => p.category === filter);

  return (
    <>
      <PageHeader />
      <FilterBar active={filter} onChange={setFilter} />

      <section className="bg-cream py-16">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filtered.length > 0
                ? filtered.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onOpen={setSelectedProduct}
                    />
                  ))
                : <EmptyState key="empty" />
              }
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
