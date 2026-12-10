import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Baby, Sparkles, MessageCircle, Camera } from 'lucide-react';

export const StoryAndFooter: React.FC = () => {
  return (
    <>
      {/* "Hecho a Mano con Historia" Section */}
      <section className="border-t border-[#E8DFD3] bg-[#FFFDF9] py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#E8DFD3] bg-[#FAF6F0] p-3">
              <img
                src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1000&q=80"
                alt="Mesa de trabajo artesanal KOKETERIASHELEN"
                className="h-[340px] w-full rounded-2xl object-cover sm:h-[420px]"
              />
              <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-[#FFFDF9] p-3">
                  <Heart className="mx-auto h-4 w-4 text-[#C87D55]" />
                  <p className="mt-1 text-[11px] font-medium text-[#2C221E]">Hecho a Mano</p>
                </div>
                <div className="rounded-xl bg-[#FFFDF9] p-3">
                  <Baby className="mx-auto h-4 w-4 text-[#DFB7B2]" />
                  <p className="mt-1 text-[11px] font-medium text-[#2C221E]">Suave para Bebés</p>
                </div>
                <div className="rounded-xl bg-[#FFFDF9] p-3">
                  <Sparkles className="mx-auto h-4 w-4 text-[#8A9A86]" />
                  <p className="mt-1 text-[11px] font-medium text-[#2C221E]">Hipoalergénico</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <span className="text-xs font-semibold tracking-[0.2em] text-[#8A9A86] uppercase">
              Nuestra Esencia
            </span>
            <h2 className="font-serif-editorial mt-2 text-3xl font-medium text-[#2C221E] sm:text-4xl">
              Hecho a Mano con Historia y Cuidado
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#6E5D55]">
              En <strong className="font-semibold text-[#2C221E]">KOKETERIASHELEN</strong>{' '}
              creemos que los accesorios guardan recuerdos. Cada par de zarcillos se hornea y lija
              a mano para lograr una ligereza imperceptible, mientras que nuestros lazos y
              cintillos nacen de linos lavados y algodones orgánicos que abrazan con ternura la
              cabecita de bebés y niñas sin apretar ni maltratar.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#6E5D55]">
              ¿Preparas un bautizo, cumpleaños, sesión de fotos o un conjunto coordinado de mamá e
              hija? Escríbenos directamente y adaptamos tallas, tonos y herrajes para tu evento.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://wa.me/584120000000?text=Hola%20KOKETERIASHELEN%2C%20quiero%20consultar%20por%20un%20pedido%20personalizado"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#8A9A86] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] text-[#FFFDF9] uppercase shadow-xs transition-colors hover:bg-[#2C221E]"
              >
                <MessageCircle className="h-4 w-4" />
                Pedidos por WhatsApp
              </a>
              <a
                href="#taller-3d"
                className="text-xs font-semibold tracking-[0.14em] text-[#C87D55] uppercase underline underline-offset-4 hover:text-[#2C221E]"
              >
                Probar en el Taller 3D
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Minimalist Footer */}
      <footer className="border-t border-[#E8DFD3] bg-[#FAF6F0] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-serif-editorial text-xl font-semibold tracking-[0.18em] text-[#2C221E]">
              KOKETERIAS<span className="font-normal text-[#C87D55]">HELEN</span>
            </p>
            <p className="mt-1 text-xs text-[#6E5D55]">
              Joyería artesanal y accesorios textiles para mujeres, niñas y bebés.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#6E5D55]">
            <a href="#catalogo" className="hover:text-[#C87D55]">
              Catálogo
            </a>
            <a href="#taller-3d" className="hover:text-[#C87D55]">
              Taller 3D
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#C87D55]"
            >
              <Camera className="h-3.5 w-3.5" />
              @koketeriashelen
            </a>
          </div>

          <p className="text-[11px] text-[#6E5D55]">
            © {new Date().getFullYear()} KOKETERIASHELEN. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
};
