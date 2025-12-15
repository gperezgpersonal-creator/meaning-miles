import React from 'react';
import Link from 'next/link';

const PatagoniaHero = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Layer: Abstract/Symbolic (Fog/Void) */}
            <div className="absolute inset-0 bg-black">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1483060268571-0ae10a5621a6?q=80&w=2576&auto=format&fit=crop')] bg-cover bg-center opacity-40 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </div>

            {/* Navigation Back */}
            <div className="absolute top-8 left-8 z-50">
                <Link href="/grow" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group">
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                    <span className="text-sm font-bold tracking-widest uppercase">Volver a Grow</span>
                </Link>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center h-full flex flex-col justify-center items-center">
                <div className="max-w-5xl mx-auto space-y-8">
                    {/* Symbolic Element: The "Switch" or "Focus Point" */}
                    <div className="w-px h-24 bg-gradient-to-b from-transparent via-neon-lime to-transparent mx-auto mb-8 animate-pulse" />

                    <div className="inline-flex items-center gap-3 border border-gray-800 bg-black/50 backdrop-blur-xl px-6 py-2 rounded-full mb-8">
                        <span className="w-2 h-2 rounded-full bg-neon-lime animate-ping" />
                        <p className="text-gray-300 font-mono text-xs tracking-[0.3em] uppercase">SYSTEM REBOOT INITIATED</p>
                    </div>

                    <h1 className="text-5xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter text-white mix-blend-difference">
                        REINICIA <br /> <span className="text-gray-500">TU MENTE.</span>
                    </h1>

                    <p className="text-xl md:text-3xl font-light text-gray-400 tracking-wide">
                        DONDE NADA TE DISTRAE.
                    </p>

                    <p className="max-w-lg mx-auto text-base text-gray-500 font-medium leading-relaxed pt-8 border-t border-gray-900 mt-8">
                        5 días de silencio radical en el corazón de la Patagonia.
                        <br />Tu sistema operativo mental necesita esto.
                    </p>

                    <div className="pt-8">
                        <button className="bg-white text-black font-bold text-lg px-12 py-4 rounded-full hover:bg-neon-lime hover:scale-105 transition-all duration-300 shadow-[0_0_50px_rgba(255,255,255,0.1)] uppercase tracking-widest">
                            Aplicar ahora
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PatagoniaHero;
