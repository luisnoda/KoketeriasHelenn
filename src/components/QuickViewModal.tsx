import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, ShieldCheck } from 'lucide-react';
import type { Product } from '../types';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2C221E]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-[#E8DFD3] bg-[#FFFDF9] shadow-2xl md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 rounded-full bg-[#FAF6F0]/90 p-2 text-[#2C221E] transition-colors hover:bg-[#E8DFD3]"
              aria-label="Cerrar vista rápida"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-square bg-[#FAF6F0] md:aspect-auto">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#FAF6F0] px-3 py-1 text-[11px] font-semibold tracking-wider text-[#8A9A86] uppercase">
                    {product.material}
                  </span>
                  {product.recommendedAge && (
                    <span className="rounded-full bg-[#DFB7B2]/45 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#2C221E] uppercase">
                      {product.recommendedAge}
                    </span>
                  )}
                </div>

                <h3 className="font-serif-editorial mt-4 text-3xl font-medium text-[#2C221E]">
                  {product.name}
                </h3>
                <p className="mt-2 text-2xl font-semibold text-[#C87D55]">
                  ${product.price.toFixed(2)}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#6E5D55]">
                  {product.description}
                </p>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#E8DFD3] bg-[#FAF6F0] p-3.5 text-xs text-[#6E5D55]">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8A9A86]" />
                  <span>
                    Elaborado artesanalmente bajo pedido o en lotes pequeños. Libre de níquel y
                    materiales abrasivos.
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product);
                  onClose();
                }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2C221E] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#C87D55]"
              >
                <Plus className="h-4 w-4" />
                Agregar al Carrito
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
