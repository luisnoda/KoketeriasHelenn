import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, Menu, X, Sparkles } from 'lucide-react';
import type { ProductCategory } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectCategory: (category: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavCategory = (category: ProductCategory) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToStudio = () => {
    setMobileMenuOpen(false);
    const studioEl = document.getElementById('taller-3d');
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E8DFD3]/80 bg-[#FAF6F0]/90 backdrop-blur-md">
      {/* Subtle top announcement bar */}
      <div className="bg-[#2C221E] px-4 py-1.5 text-center text-[11px] tracking-[0.16em] text-[#FAF6F0] uppercase">
        Piezas artesanales hechas a mano • Línea especial para bebés y niñas
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3.5 sm:px-6 lg:gap-12 lg:px-8">
        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full p-2 text-[#2C221E] transition-colors hover:bg-[#E8DFD3]/60 lg:hidden"
          aria-label="Abrir menú"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Brand Logo */}
        <a
          href="#inicio"
          className="shrink-0 font-serif-editorial text-xl font-semibold tracking-[0.18em] text-[#2C221E] sm:text-2xl lg:mr-6"
        >
          KOKETERIAS<span className="font-normal text-[#C87D55]">HELEN</span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex">
          <button
            type="button"
            onClick={() => handleNavCategory('Zarcillos')}
            className="text-xs font-medium tracking-[0.12em] text-[#2C221E]/85 uppercase transition-colors hover:text-[#C87D55]"
          >
            Zarcillos
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Pulseras')}
            className="text-xs font-medium tracking-[0.12em] text-[#2C221E]/85 uppercase transition-colors hover:text-[#C87D55]"
          >
            Pulseras y Collares
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Lazos')}
            className="text-xs font-medium tracking-[0.12em] text-[#2C221E]/85 uppercase transition-colors hover:text-[#C87D55]"
          >
            Lazos y Cintillos
          </button>
          <button
            type="button"
            onClick={() => handleNavCategory('Ganchitos')}
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.12em] text-[#2C221E]/85 uppercase transition-colors hover:text-[#C87D55]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#DFB7B2]" />
            Niñas y Bebés
          </button>
          <button
            type="button"
            onClick={handleScrollToStudio}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#C87D55]/40 bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold tracking-[0.1em] text-[#C87D55] uppercase shadow-xs transition-all hover:border-[#C87D55] hover:bg-[#C87D55] hover:text-[#FFFDF9]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Personalizar 3D
          </button>
        </nav>

        {/* Right Actions: Search + Cart */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="relative flex items-center">
            <AnimatePresence>
              {searchOpen && (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 190, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    const catalogEl = document.getElementById('catalogo');
                    if (catalogEl && e.target.value.trim().length === 1) {
                      catalogEl.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  placeholder="Buscar pieza o material..."
                  className="mr-1.5 rounded-full border border-[#E8DFD3] bg-[#FFFDF9] px-3.5 py-1.5 text-xs text-[#2C221E] placeholder-[#6E5D55]/70 focus:border-[#C87D55] focus:outline-none"
                  autoFocus
                />
              )}
            </AnimatePresence>
            <button
              type="button"
              onClick={() => {
                if (searchOpen && searchQuery) {
                  onSearchChange('');
                }
                setSearchOpen((prev) => !prev);
              }}
              className="rounded-full p-2 text-[#2C221E] transition-colors hover:bg-[#E8DFD3]/60"
              aria-label="Buscar"
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-full border border-[#E8DFD3] bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-medium text-[#2C221E] transition-all hover:border-[#C87D55]"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="h-4 w-4 text-[#C87D55]" />
            <span className="hidden sm:inline">Carrito</span>
            <motion.span
              key={cartCount}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#2C221E] px-1.5 text-[11px] font-semibold text-[#FAF6F0]"
            >
              {cartCount}
            </motion.span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-[#E8DFD3] bg-[#FFFDF9] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <button
                type="button"
                onClick={() => handleNavCategory('Zarcillos')}
                className="rounded-lg px-3 py-2.5 text-left text-xs font-medium tracking-[0.12em] text-[#2C221E] uppercase hover:bg-[#FAF6F0]"
              >
                Zarcillos
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory('Pulseras')}
                className="rounded-lg px-3 py-2.5 text-left text-xs font-medium tracking-[0.12em] text-[#2C221E] uppercase hover:bg-[#FAF6F0]"
              >
                Pulseras y Collares
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory('Lazos')}
                className="rounded-lg px-3 py-2.5 text-left text-xs font-medium tracking-[0.12em] text-[#2C221E] uppercase hover:bg-[#FAF6F0]"
              >
                Lazos y Cintillos
              </button>
              <button
                type="button"
                onClick={() => handleNavCategory('Ganchitos')}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-xs font-medium tracking-[0.12em] text-[#2C221E] uppercase hover:bg-[#FAF6F0]"
              >
                <span className="h-2 w-2 rounded-full bg-[#DFB7B2]" />
                Niñas y Bebés
              </button>
              <button
                type="button"
                onClick={handleScrollToStudio}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C87D55] px-4 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#FFFDF9] uppercase"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Personalizar en 3D
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
