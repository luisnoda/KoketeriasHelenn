import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[#FAF6F0] pt-8 pb-16 sm:pt-12 sm:pb-24">
      {/* Subtle organic background shapes */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#DFB7B2]/20 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#8A9A86]/15 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E8DFD3] bg-[#FFFDF9] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#8A9A86] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C87D55]" />
            Artesanía Boho-Chic • Edición Contemporánea
          </div>

          <h1 className="font-serif-editorial text-4xl leading-[1.08] font-medium text-[#2C221E] sm:text-5xl lg:text-6xl">
            Piezas únicas hechas a mano para{' '}
            <span className="italic text-[#C87D55]">cada etapa</span> de tu historia.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6E5D55] sm:text-lg">
            Desde zarcillos esculpidos en arcilla polimérica y collares de cuentas tejidas a mano,
            hasta delicados lazos y cintillos en lino suave pensados para la comodidad de niñas y
            bebés.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#catalogo"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#2C221E] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FAF6F0] uppercase shadow-sm transition-colors hover:bg-[#C87D55]"
            >
              Explorar Colección
              <ArrowRight className="h-4 w-4" />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#taller-3d"
              className="inline-flex items-center gap-2 rounded-full border border-[#C87D55] bg-[#FFFDF9] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#C87D55] uppercase transition-colors hover:bg-[#C87D55]/10"
            >
              <Sparkles className="h-4 w-4" />
              Diseña el Tuyo en 3D
            </motion.a>
          </div>

          {/* Craft pillars */}
          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E8DFD3] pt-6">
            <div>
              <p className="font-serif-editorial text-xl font-semibold text-[#2C221E]">100%</p>
              <p className="mt-0.5 text-xs text-[#6E5D55]">Moldeado y cosido a mano</p>
            </div>
            <div>
              <p className="font-serif-editorial text-xl font-semibold text-[#2C221E]">Suave</p>
              <p className="mt-0.5 text-xs text-[#6E5D55]">Lino e insumos hipoalergénicos</p>
            </div>
            <div>
              <p className="font-serif-editorial text-xl font-semibold text-[#2C221E]">A medida</p>
              <p className="mt-0.5 text-xs text-[#6E5D55]">Personalización 3D en vivo</p>
            </div>
          </div>
        </motion.div>

        {/* Right Asymmetric Editorial Collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
          className="relative lg:col-span-6"
        >
          <div className="grid grid-cols-12 items-end gap-4">
            {/* Main tall image: Artisan Jewelry */}
            <div className="col-span-7 overflow-hidden rounded-t-[120px] rounded-b-2xl border border-[#E8DFD3] bg-[#FFFDF9] p-2 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=80"
                alt="Bisutería artesanal en tonos cálidos"
                className="h-[340px] w-full rounded-t-[112px] rounded-b-xl object-cover sm:h-[430px]"
              />
            </div>

            {/* Secondary image: Textile hair bows & kids line */}
            <div className="col-span-5 flex flex-col gap-4">
              <div className="overflow-hidden rounded-2xl border border-[#E8DFD3] bg-[#FFFDF9] p-2 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80"
                  alt="Accesorios textiles suaves en lino y tonos crema para niñas y bebés"
                  className="h-[200px] w-full rounded-xl object-cover sm:h-[250px]"
                />
              </div>

              <div className="rounded-2xl border border-[#E8DFD3] bg-[#FFFDF9] p-4 shadow-xs">
                <span className="inline-block rounded-full bg-[#DFB7B2]/35 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#2C221E] uppercase">
                  Línea Infantil
                </span>
                <p className="font-serif-editorial mt-2 text-lg leading-snug font-medium text-[#2C221E]">
                  Lazos y cintillos que cuidan su delicado cabello.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
