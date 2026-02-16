"use client";

import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import CookieCard from "./components/CookieCard";
import Footer from "./components/Footer";
import cookiesData from "./data/cookies.json";
import { Box, ChevronDown, Sparkles } from "lucide-react";

export default function Home() {
  const individualCookies = cookiesData.filter(c => c.tipo === "individual");

  return (
    <main className="min-h-screen bg-brand-white selection:bg-brand-blue selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-blue-light/30">
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.1, 1, 1.1],
              rotate: [0, -5, 0]
            }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-40 -left-20 w-[800px] h-[800px] bg-brand-blue/5 rounded-full blur-3xl"
          />

          {/* Subtle Japanese Patterns Icons */}
          <div className="absolute top-1/4 left-10 text-brand-blue/10 rotate-12">
            <span className="text-[120px] font-japanese">青</span>
          </div>
          <div className="absolute bottom-1/4 right-10 text-brand-blue/10 -rotate-12">
            <span className="text-[120px] font-japanese">白</span>
          </div>
        </div>

        <div className="section-container relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center"
          >
            <div className="mb-6 px-4 py-1 rounded-full border border-brand-blue/20 bg-white/50 backdrop-blur-sm shadow-sm inline-flex items-center gap-2">
              <Sparkles size={14} className="text-brand-blue" />
              <span className="text-[10px] tracking-widest uppercase font-bold text-brand-blue/60">Galletas Artesanales</span>
            </div>

            <h1 className="text-6xl md:text-9xl tracking-tighter mb-4 flex flex-col items-center">
              <span className="block">sienna</span>
              <span className="text-2xl md:text-4xl tracking-[0.5em] text-brand-accent font-japanese mt-[-10px] md:mt-[2px]">
                シエンナ
              </span>
            </h1>

            <p className="max-w-xl text-slate-500 text-lg md:text-xl mb-12 leading-relaxed font-light">
              Donde la Elegancia japonesa se encuentra con el alma de lo artesanal.
              Creamos galletas que son mucho mas que un postre: "Del horno a tu casa".
            </p>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="#individual"
                className="bg-brand-blue text-white px-10 py-5 rounded-full text-lg font-bold shadow-2xl shadow-brand-blue/40 flex items-center gap-3 group overflow-hidden relative"
              >
                <span className="relative z-10">Explorar Menú</span>
                <motion.div
                  className="absolute inset-0 bg-brand-accent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"
                />
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-blue/30"
          >
            <ChevronDown size={32} />
          </motion.div>
        </div>
      </section>

      {/* Individual Cookies Section */}
      <section id="individual" className="section-container">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-blue/40 font-japanese text-sm tracking-widest block mb-4">MOMENTOS ÚNICOS</span>
            <h2 className="text-4xl md:text-5xl mb-6">Galletas Individuales Grandes</h2>
            <p className="text-slate-500 leading-relaxed">
              Cada pieza es una obra maestra de aproximadamente 140g, horneada diariamente con ingredientes de la más alta calidad y un balance perfecto de texturas.
            </p>
          </div>
          <div className="bg-brand-blue-light px-6 py-4 rounded-2xl border border-brand-blue/5">
            <span className="text-brand-blue font-bold text-lg">$1.50 - $1.80</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {individualCookies.map((cookie, idx) => (
            <motion.div
              key={cookie.nombre}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <CookieCard {...cookie} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Packages Section */}
      <section id="packages" className="bg-brand-blue-light/50 py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl group"
            >
              <div className="absolute inset-0 bg-brand-blue-light flex items-center justify-center">
                <Box size={100} className="text-brand-blue/10" />
                <span className="absolute bottom-10 font-japanese text-brand-blue/20 text-4xl">贈り物</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/60 to-transparent flex items-end p-10">
                <div className="text-white">
                  <span className="bg-brand-accent px-4 py-1 rounded-full text-[10px] font-bold tracking-widest mb-4 inline-block">BEST SELLER</span>
                  <h3 className="text-3xl text-white mb-2">Caja de Regalo Sienna</h3>
                  <p className="text-white/80">Selección especial de 4 galletas pequeñas de temporada.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-brand-blue/40 font-japanese text-sm tracking-widest block mb-4">GIFTS & SHARING</span>
              <h2 className="text-4xl md:text-5xl mb-8">Paquetes de 4 Galletas Pequeñas</h2>
              <div className="space-y-6 mb-12">
                <div className="flex gap-4 items-start">
                  <div className="bg-brand-blue text-white p-2 rounded-lg mt-1 group-hover:bg-brand-accent transition-colors">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h4 className="text-lg text-slate-800 mb-1">Versión Miniatura</h4>
                    <p className="text-slate-500 text-sm italic">Toda la intensidad de nuestras recetas originales en un formato bocado.</p>
                  </div>
                </div>
                {/* <div className="flex gap-4 items-start">
                  <div className="bg-brand-blue text-white p-2 rounded-lg mt-1">
                    <Sparkles size={16} />
                  </div>
                  <div>
                    <h4 className="text-lg text-slate-800 mb-1">Packaging Premium</h4>
                    <p className="text-slate-500 text-sm">Empacado con estética Wabi-sabi, ideal para regalos especiales.</p>
                  </div>
                </div> */}
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <div className="text-center sm:text-left">
                  <span className="text-slate-400 text-sm line-through block">$1.00</span>
                  <span className="text-4xl font-bold text-brand-blue">$0.90</span>
                </div>
                <button className="flex-grow sm:flex-grow-0 bg-slate-900 text-white px-12 py-5 rounded-full font-bold hover:bg-brand-blue transition-all duration-300 shadow-xl">
                  Ordenar Pack
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Decorative Text */}
      <section className="py-20 overflow-hidden relative border-y border-brand-blue/5">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center opacity-[0.03] select-none pointer-events-none"
        >
          <span className="text-[120px] font-bold uppercase tracking-tighter">Sienna Cookies Catalog シエンナ</span>
          <span className="text-[120px] font-bold uppercase tracking-tighter">Sienna Cookies Catalog シエンナ</span>
          <span className="text-[120px] font-bold uppercase tracking-tighter">Sienna Cookies Catalog シエンナ</span>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
