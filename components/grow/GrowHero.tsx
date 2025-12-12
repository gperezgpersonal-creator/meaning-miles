import React from 'react';
import Link from 'next/link';

const GrowHero = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 bg-black">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544333323-ec139c87120c?q=80&w=2664&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-overlay" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
            </div>

            {/* Navigation / Return to Home */}
            <div className="absolute top-6 left-6 z-20">
                <Link href="/" className="text-white/70 hover:text-neon-lime transition-colors duration-300 flex items-center gap-2 text-sm uppercase tracking-widest font-medium">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Meaning Miles Home
                </Link>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 font-heading">
                    <span className="block text-white mb-2">APAGA EL RUIDO.</span>
                    <span className="text-neon-lime">ENCIENDE TU PROPÓSITO.</span>
                </h1>

                <p className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-200 mb-12 font-light leading-relaxed">
                    Experiencias de viaje diseñadas para combatir el burnout, recuperar tu enfoque y reconectar con lo que realmente importa.
                    <span className="block mt-2 font-medium text-white">No son vacaciones, es una reinicialización.</span>
                </p>

                {/* CTA Bar */}
                <div className="inline-flex flex-col md:flex-row items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 hover:border-neon-lime/50 transition-colors duration-300">
                    <div className="relative group">
                        <select defaultValue="" className="appearance-none bg-transparent text-white pl-4 pr-10 py-3 rounded-xl border border-white/30 focus:outline-none focus:border-neon-lime cursor-pointer min-w-[200px] font-medium">
                            <option value="" disabled>¿Qué necesitas hoy?</option>
                            <option value="calma" className="text-black">Calma</option>
                            <option value="energia" className="text-black">Energía</option>
                            <option value="claridad" className="text-black">Claridad</option>
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neon-lime">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        </div>
                    </div>

                    <button className="bg-neon-lime text-black font-bold px-8 py-3 rounded-xl hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(204,255,0,0.3)]">
                        VER PRÓXIMAS SALIDAS &rarr;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default GrowHero;
