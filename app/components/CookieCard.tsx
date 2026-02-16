"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface CookieCardProps {
    nombre: string;
    precio: number;
    descripcion: string;
    img?: string;
}

export default function CookieCard({ nombre, precio, descripcion, img }: CookieCardProps) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="cookie-card h-full flex flex-col group bg-white"
        >
            <div className="relative aspect-square overflow-hidden">
                {img ? (
                    <Image
                        src={img}
                        alt={nombre}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full bg-brand-blue-light flex items-center justify-center">
                        <span className="text-brand-blue/20 font-japanese text-6xl">シ</span>
                    </div>
                )}
                <div className="absolute top-4 right-4 bg-brand-white/90 backdrop-blur-sm px-3 py-1 rounded-full border border-brand-blue/10">
                    <span className="text-brand-blue font-bold text-sm">
                        ${precio.toFixed(2)}
                    </span>
                </div>
            </div>

            <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl mb-2 group-hover:text-brand-accent transition-colors duration-300">
                    {nombre}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-grow">
                    {descripcion}
                </p>

                <button className="mt-6 w-full border border-brand-blue/20 py-2 rounded-lg text-brand-blue text-sm font-semibold hover:bg-brand-blue hover:text-white transition-all duration-300">
                    Agregar al carrito
                </button>
            </div>
        </motion.div>
    );
}
