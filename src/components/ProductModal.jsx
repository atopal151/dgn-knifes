import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Package, TreePine, Minus, Plus, Expand, Minimize2 } from 'lucide-react';

const CATEGORY_LABELS = {
  mutfak: 'collection.filterMutfak',
  av: 'collection.filterAv',
  koleksiyon: 'collection.filterKoleksiyon',
};

export default function ProductModal({ product, onClose }) {
  const { t } = useTranslation();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isImageFullscreen, setIsImageFullscreen] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef(null);

  const canZoomOut = zoomLevel > 1;
  const canZoomIn = zoomLevel < 2.2;

  const zoomOut = () => setZoomLevel((prev) => Math.max(1, Number((prev - 0.2).toFixed(2))));
  const zoomIn = () => setZoomLevel((prev) => Math.min(2.2, Number((prev + 0.2).toFixed(2))));
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  const getPanBounds = (element) => {
    const maxX = Math.max(0, ((element.clientWidth * zoomLevel) - element.clientWidth) / 2);
    const maxY = Math.max(0, ((element.clientHeight * zoomLevel) - element.clientHeight) / 2);
    return { maxX, maxY };
  };

  const onImagePointerDown = (event) => {
    if (zoomLevel <= 1) return;
    event.preventDefault();
    const element = event.currentTarget;
    const { maxX, maxY } = getPanBounds(element);
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startPanX: clamp(pan.x, -maxX, maxX),
      startPanY: clamp(pan.y, -maxY, maxY),
    };
    setIsDragging(true);
    element.setPointerCapture(event.pointerId);
  };

  const onImagePointerMove = (event) => {
    if (!dragStateRef.current || dragStateRef.current.pointerId !== event.pointerId) return;
    const element = event.currentTarget;
    const { maxX, maxY } = getPanBounds(element);
    const deltaX = event.clientX - dragStateRef.current.startX;
    const deltaY = event.clientY - dragStateRef.current.startY;

    setPan({
      x: clamp(dragStateRef.current.startPanX + deltaX, -maxX, maxX),
      y: clamp(dragStateRef.current.startPanY + deltaY, -maxY, maxY),
    });
  };

  const onImagePointerEnd = (event) => {
    if (!dragStateRef.current || dragStateRef.current.pointerId !== event.pointerId) return;
    dragStateRef.current = null;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  useEffect(() => {
    if (!product) return undefined;

    const onEscape = (event) => {
      if (event.key !== 'Escape') return;
      if (isImageFullscreen) {
        setIsImageFullscreen(false);
        return;
      }
      onClose();
    };

    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [product, onClose, isImageFullscreen]);

  useEffect(() => {
    if (!product) return;
    setZoomLevel(1);
    setIsImageFullscreen(false);
    setPan({ x: 0, y: 0 });
  }, [product]);

  useEffect(() => {
    if (zoomLevel <= 1) {
      setPan({ x: 0, y: 0 });
    }
  }, [zoomLevel]);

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

                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={zoomOut}
                    disabled={!canZoomOut}
                    className="rounded-[20px] p-2 bg-primary/85 text-cream hover:bg-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Zoom out"
                  >
                    <Minus size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={zoomIn}
                    disabled={!canZoomIn}
                    className="rounded-[20px] p-2 bg-primary/85 text-cream hover:bg-primary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Zoom in"
                  >
                    <Plus size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsImageFullscreen(true)}
                    className="rounded-[20px] p-2 bg-primary/85 text-cream hover:bg-primary transition-colors"
                    aria-label="Open image fullscreen"
                  >
                    <Expand size={16} />
                  </button>
                </div>

                <div className="relative min-h-[320px] lg:min-h-[560px] flex items-center justify-center p-6 md:p-8">
                  <div className="w-full max-w-[720px] rounded-[20px] border border-cream/20 bg-primary/25 backdrop-blur-sm p-3 md:p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                    <img
                      src={product.image}
                      alt={t(product.nameKey)}
                      className={`w-full max-h-[70vh] object-contain rounded-[14px] transition-transform duration-200 ease-out ${
                        zoomLevel > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
                      }`}
                      style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                        touchAction: zoomLevel > 1 ? 'none' : 'auto',
                      }}
                      onPointerDown={onImagePointerDown}
                      onPointerMove={onImagePointerMove}
                      onPointerUp={onImagePointerEnd}
                      onPointerCancel={onImagePointerEnd}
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

      {product && isImageFullscreen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] bg-primary/95 backdrop-blur-sm"
          onClick={() => setIsImageFullscreen(false)}
        >
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                zoomOut();
              }}
              disabled={!canZoomOut}
              className="rounded-[20px] p-2 bg-secondary/90 text-cream hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Zoom out fullscreen"
            >
              <Minus size={18} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                zoomIn();
              }}
              disabled={!canZoomIn}
              className="rounded-[20px] p-2 bg-secondary/90 text-cream hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Zoom in fullscreen"
            >
              <Plus size={18} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setIsImageFullscreen(false);
              }}
              className="rounded-[20px] p-2 bg-secondary/90 text-cream hover:bg-secondary transition-colors"
              aria-label="Close fullscreen"
            >
              <X size={18} />
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                setIsImageFullscreen(false);
              }}
              className="rounded-[20px] px-3 py-2 bg-secondary/90 text-cream hover:bg-secondary transition-colors flex items-center gap-2 font-body text-xs tracking-wide uppercase"
            >
              <Minimize2 size={16} />
              Exit Fullscreen
            </button>
          </div>

          <div
            className="h-full w-full flex items-center justify-center p-4 md:p-10"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={product.image}
              alt={t(product.nameKey)}
              className={`max-w-full max-h-full object-contain transition-transform duration-200 ease-out ${
                zoomLevel > 1 ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
              }`}
              style={{
                transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomLevel})`,
                touchAction: zoomLevel > 1 ? 'none' : 'auto',
              }}
              onPointerDown={onImagePointerDown}
              onPointerMove={onImagePointerMove}
              onPointerUp={onImagePointerEnd}
              onPointerCancel={onImagePointerEnd}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
