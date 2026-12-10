import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';
import type { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartId: string, delta: number) => void;
  onRemoveItem: (cartId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderSent, setOrderSent] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    setOrderSent(true);
    setTimeout(() => {
      setOrderSent(false);
      onClearCart();
      onClose();
    }, 2200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2C221E]/40 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E8DFD3] bg-[#FFFDF9] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8DFD3] px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#C87D55]" />
                <h2 className="font-serif-editorial text-2xl font-medium text-[#2C221E]">
                  Tu Bolsa
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full p-2 text-[#6E5D55] transition-colors hover:bg-[#FAF6F0] hover:text-[#2C221E]"
                aria-label="Cerrar carrito"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {orderSent ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#8A9A86]" />
                  <h3 className="font-serif-editorial mt-4 text-2xl font-medium text-[#2C221E]">
                    ¡Pedido registrado!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6E5D55]">
                    Gracias por elegir piezas hechas a mano en KOKETERIASHELEN. Te contactaremos
                    para coordinar los detalles de entrega.
                  </p>
                </div>
              ) : items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="rounded-full bg-[#FAF6F0] p-5">
                    <ShoppingBag className="h-8 w-8 text-[#C87D55]/60" />
                  </div>
                  <p className="font-serif-editorial mt-4 text-2xl text-[#2C221E]">
                    Tu bolsa está vacía
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6E5D55]">
                    Explora nuestra colección artesanal o crea un accesorio único en el Taller 3D.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.cartId}
                      className="rounded-2xl border border-[#E8DFD3] bg-[#FAF6F0]/70 p-4"
                    >
                      <div className="flex gap-3.5">
                        {item.type === 'catalog' && item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-20 w-20 shrink-0 rounded-xl object-cover"
                          />
                        ) : (
                          <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border border-[#E8DFD3] bg-[#FFFDF9] p-2 text-center">
                            <Sparkles className="h-5 w-5 text-[#C87D55]" />
                            <span className="mt-1 text-[10px] font-semibold tracking-wider text-[#2C221E] uppercase">
                              3D Custom
                            </span>
                          </div>
                        )}

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h3 className="font-serif-editorial text-lg leading-tight font-medium text-[#2C221E]">
                                {item.name}
                              </h3>
                              {item.type === 'catalog' && (
                                <p className="mt-0.5 text-xs text-[#6E5D55]">
                                  {item.material}
                                  {item.recommendedAge ? ` • ${item.recommendedAge}` : ''}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartId)}
                              className="text-[#6E5D55] transition-colors hover:text-[#C87D55]"
                              aria-label="Eliminar artículo"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Custom 3D Specs Summary */}
                          {item.type === 'custom' && item.customSpecs && (
                            <div className="mt-2 space-y-1.5 rounded-xl bg-[#FFFDF9] p-2.5 text-[11px] text-[#6E5D55]">
                              <p>
                                <span className="font-semibold text-[#2C221E]">Modelo:</span>{' '}
                                {item.customSpecs.modelName}
                              </p>
                              <p>
                                <span className="font-semibold text-[#2C221E]">Material:</span>{' '}
                                {item.customSpecs.materialName}
                              </p>
                              <div className="space-y-1 pt-0.5">
                                <span className="block font-semibold text-[#2C221E]">
                                  Colores por pieza:
                                </span>
                                <div className="grid grid-cols-1 gap-1">
                                  {item.customSpecs.partColors.map((pc) => (
                                    <div
                                      key={pc.key}
                                      className="flex items-center justify-between gap-2"
                                    >
                                      <span className="truncate">{pc.label}:</span>
                                      <span className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#2C221E]">
                                        <span
                                          className="inline-block h-2.5 w-2.5 rounded-full border border-[#2C221E]/25"
                                          style={{ backgroundColor: pc.color }}
                                        />
                                        {pc.colorName}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                                {item.customSpecs.customBeadCount !== undefined &&
                                  item.customSpecs.customBeadCount > 0 && (
                                    <p className="text-[10px] text-[#C87D55]">
                                      + {item.customSpecs.customBeadCount} cuenta(s) pintadas
                                      individualmente en 3D
                                    </p>
                                  )}
                              </div>
                              <p className="pt-0.5">
                                <span className="font-semibold text-[#2C221E]">Sujeción:</span>{' '}
                                {item.customSpecs.fastenerName}
                              </p>
                            </div>
                          )}

                          {/* Price & Quantity */}
                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#E8DFD3] bg-[#FFFDF9]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartId, -1)}
                                className="p-1.5 text-[#2C221E] hover:text-[#C87D55]"
                                aria-label="Disminuir cantidad"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2.5 text-xs font-semibold text-[#2C221E]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartId, 1)}
                                className="p-1.5 text-[#2C221E] hover:text-[#C87D55]"
                                aria-label="Aumentar cantidad"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[#2C221E]">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !orderSent && (
              <div className="border-t border-[#E8DFD3] bg-[#FAF6F0] px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6E5D55]">Subtotal estimado</span>
                  <span className="font-serif-editorial text-2xl font-semibold text-[#2C221E]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[#6E5D55]">
                  Empaque artesanal incluido en cada pedido.
                </p>

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#2C221E] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FAF6F0] uppercase transition-colors hover:bg-[#C87D55]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Finalizar Pedido Artesanal
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
