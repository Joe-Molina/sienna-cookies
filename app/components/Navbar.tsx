"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-blue/5 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="group">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold tracking-tighter text-brand-blue group-hover:text-brand-accent transition-colors duration-300">
              sienna
            </span>
            <span className="text-[10px] tracking-[0.3em] uppercase text-brand-blue/60 group-hover:text-brand-blue transition-colors duration-300 -mt-1 font-medium">
              シエンナ
            </span>
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-12">
          <Link href="#individual" className="nav-link">Individuales</Link>
          <Link href="#packages" className="nav-link">Paquetes</Link>
          <Link href="#contact" className="nav-link">Contacto</Link>
        </div>

        <button className="bg-brand-blue text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-brand-accent transition-all duration-300 shadow-lg shadow-brand-blue/20">
          Ordenar ahora
        </button>
      </div>
    </motion.nav>
  );
}
