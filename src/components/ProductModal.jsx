import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, TreePine } from 'lucide-react';

const CATEGORY_LABELS = {
  mutfak: 'collection.filterMutfak',
  av: 'collection.filterAv',
  koleksiyon: 'collection.filterKoleksiyon',
};

export default function ProductModal({ product, onClose }) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!product) return undefined;

    const onEscape = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-8 bg-primary/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-6xl max-h-[90vh] overflow-auto bg-card rounded-[20px] border border-accent/30"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 rounded-[20px] p-2 bg-primary/85 text-cream hover:bg-primary transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative min-h-[320px] lg:min-h-[560px] overflow-hidden bg-primary/90">
                <div className="absolute inset-0">
                  <img
                    src={product.image}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover scale-110 blur-2xl opacity-35"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/35 via-primary/20 to-primary/55" />
                </div>

                <div className="relative min-h-[320px] lg:min-h-[560px] flex items-center justify-center p-6 md:p-8">
                  <div className="w-full max-w-[720px] rounded-[20px] border border-cream/20 bg-primary/25 backdrop-blur-sm p-3 md:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                    <img
                      src={product.image}
                      alt={t(product.nameKey)}
                      className="w-full max-h-[70vh] object-contain rounded-[14px]"
                    />
                  </div>
                </div>
              </div>

              <div className="p-6 md:p-8 lg:p-10">
                <span className="inline-block rounded-[20px] bg-accent text-cream font-body text-[11px] uppercase tracking-[0.1em] px-3 py-1">
                  {t(CATEGORY_LABELS[product.category])}
                </span>

                <h2 className="mt-4 font-heading font-normal text-primary text-3xl md:text-4xl">
                  {t(product.nameKey)}
                </h2>

                <p className="mt-4 font-body text-muted leading-relaxed">
                  {t(product.descKey)}
                </p>

                <div className="mt-8 pt-6 border-t border-cream space-y-4">
                  <div className="flex items-center gap-2">
                    <Package size={16} strokeWidth={1.6} className="text-accent" />
                    <span className="font-body text-sm text-warm">
                      {product.material}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <TreePine size={16} strokeWidth={1.6} className="text-accent" />
                    <span className="font-body text-sm text-warm">
                      {product.handleMaterial}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
