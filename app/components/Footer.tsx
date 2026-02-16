"use client";
import { Instagram, MapPin, Phone } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-brand-blue text-white pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    <div className="flex flex-col">
                        <span className="text-3xl font-bold tracking-tighter mb-1">sienna</span>
                        <span className="text-[12px] tracking-[0.4em] uppercase text-white/60 mb-6 font-japanese">シエンナ</span>
                        <p className="text-white/70 text-sm max-w-xs leading-relaxed">
                            Artesanía en cada galleta. Fusión de tradición y modernidad con ingredientes premium.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white text-lg mb-6">Enlaces</h4>
                        <ul className="space-y-4 text-white/60 text-sm">
                            <li><Link href="#individual" className="hover:text-white transition-colors">Individuales Grandes</Link></li>
                            <li><Link href="#packages" className="hover:text-white transition-colors">Paquetes de 4</Link></li>
                            <li><Link href="/about" className="hover:text-white transition-colors">Nuestra Historia</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white text-lg mb-6">Contacto</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center space-x-3 text-white/60 text-sm">
                                <MapPin size={18} />
                                <span>Carabobo, Mariara</span>
                            </li>
                            <li className="flex items-center space-x-3 text-white/60 text-sm">
                                <Instagram size={18} />
                                <a href="#" className="hover:text-white transition-colors">@sienna.cookies</a>
                            </li>
                            <li className="flex items-center space-x-3 text-white/60 text-sm">
                                <Phone size={18} />
                                <span>+58 424 3262925</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest uppercase text-white/40">
                    <p>© 2026 sienna シエンナ. All rights reserved.</p>
                    <div className="mt-4 md:mt-0">
                        Hecho por <a href="https://jodomodev.com" className="text-white hover:text-brand-accent transition-colors font-bold">jodomodev</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
