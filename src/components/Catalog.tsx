import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Plus, Check, Sparkles } from 'lucide-react';
import type { Product, ProductCategory } from '../types';

interface CatalogProps {
  products: Product[];
  selectedCategory: ProductCategory;
  onSelectCategory: (cat: ProductCategory) => void;
  searchQuery: string;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'Todos', label: 'Todos' },
  { id: 'Zarcillos', label: 'Zarcillos' },
  { id: 'Pulseras', label: 'Pulseras' },
  { id: 'Collares', label: 'Collares' },
  { id: 'Lazos', label: 'Lazos' },
  { id: 'Cintillos', label: 'Cintillos' },
  { id: 'Ganchitos', label: 'Ganchitos (Niñas y Bebés)' },
];

export const Catalog: React.FC<CatalogProps> = ({
  products,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onQuickView,
  onAddToCart,
}) => {
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.recommendedAge && p.recommendedAge.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (product: Product) => {
    onAddToCart(product);
    setAddedId(product.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product.id ? null : prev));
    }, 1200);
  };

  return (
    <section id="catalogo" className="bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 border-b border-[#E8DFD3] pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] text-[#C87D55] uppercase">
              Colección Curada
            </span>
            <h2 className="font-serif-editorial mt-2 text-3xl font-medium text-[#2C221E] sm:text-4xl">
              Joyería & Accesorios Textiles
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#6E5D55]">
            Cada pieza se elabora en pequeños lotes con materiales nobles y suaves al tacto.
            Explora por categoría o diseña la tuya a medida.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all ${
                  active
                    ? 'bg-[#2C221E] text-[#FAF6F0] shadow-xs'
                    : 'border border-[#E8DFD3] bg-[#FAF6F0] text-[#6E5D55] hover:border-[#C87D55] hover:text-[#2C221E]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-14 rounded-2xl border border-[#E8DFD3] bg-[#FAF6F0] p-12 text-center">
            <Sparkles className="mx-auto h-7 w-7 text-[#C87D55]" />
            <p className="font-serif-editorial mt-3 text-2xl text-[#2C221E]">
              No encontramos piezas con esa búsqueda
            </p>
            <p className="mt-1 text-sm text-[#6E5D55]">
              Prueba otra palabra clave o crea tu accesorio exacto en el Taller 3D.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product, index) => {
              const isAdded = addedId === product.id;
              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8DFD3] bg-[#FAF6F0]/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#C87D55]/50 hover:shadow-md"
                >
                  {/* Image container */}
                  <div className="relative aspect-[4/5] overflow-hidden bg-[#E8DFD3]/30">
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      {product.badge && (
                        <span className="rounded-full bg-[#FFFDF9]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#2C221E] uppercase backdrop-blur-xs">
                          {product.badge}
                        </span>
                      )}
                      {product.recommendedAge && (
                        <span className="rounded-full bg-[#DFB7B2]/95 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#2C221E] uppercase backdrop-blur-xs">
                          {product.recommendedAge}
                        </span>
                      )}
                    </div>

                    {/* Quick view hover button */}
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9]/95 px-3 py-1.5 text-[11px] font-medium text-[#2C221E] opacity-90 shadow-sm backdrop-blur-xs transition-all hover:bg-[#2C221E] hover:text-[#FAF6F0] sm:opacity-0 sm:group-hover:opacity-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Vista rápida
                    </button>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium tracking-wider text-[#8A9A86] uppercase">
                          {product.material}
                        </span>
                        <span className="text-[11px] text-[#6E5D55]">{product.category}</span>
                      </div>
                      <h3 className="font-serif-editorial mt-1.5 text-xl font-medium text-[#2C221E]">
                        {product.name}
                      </h3>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E8DFD3]/80 pt-3.5">
                      <span className="text-base font-semibold text-[#2C221E]">
                        ${product.price.toFixed(2)}
                      </span>

                      <motion.button
                        whileTap={{ scale: 0.94 }}
                        type="button"
                        onClick={() => handleAdd(product)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                          isAdded
                            ? 'bg-[#8A9A86] text-[#FFFDF9]'
                            : 'bg-[#2C221E] text-[#FAF6F0] hover:bg-[#C87D55]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            Agregado
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            Agregar
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
