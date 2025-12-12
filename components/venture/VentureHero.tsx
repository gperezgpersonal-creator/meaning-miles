import React from 'react';
import Link from 'next/link';

const VentureHero = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 bg-black">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2673&auto=format&fit=crop')] bg-cover bg-center opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/30 mix-blend-overlay" />
                {/* Warm Overlay */}
                <div className="absolute inset-0 bg-orange-500/10 mix-blend-soft-light" />
            </div>

            {/* Navigation / Return to Home */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
                <Link href="/" className="group bg-white/80 backdrop-blur-md border border-white/40 hover:border-solar-orange/50 text-gray-800 hover:text-solar-orange px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-2 text-xs uppercase tracking-[0.1em] font-medium hover:pl-3 hover:pr-5 shadow-lg">
                    <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    <span>Back to Meaning Miles</span>
                </Link>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight text-white drop-shadow-lg">
                        <span className="block italic font-serif opacity-90 text-4xl md:text-6xl mb-4 text-warm-ochre">El mundo está esperando.</span>
                        ¿HACEMOS LAS MALETAS?
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl md:text-2xl text-white mb-12 font-medium drop-shadow-md">
                        Tus vacaciones soñadas, sin el estrés de planearlas.
                        <span className="block mt-2">Tú eliges el destino, nosotros trazamos la ruta.</span>
                    </p>

                    {/* Airbnb-style Search Bar */}
                    <div className="max-w-3xl mx-auto bg-white rounded-full p-2 shadow-2xl flex flex-col md:flex-row gap-2 transform transition-transform hover:scale-[1.01]">
                        <div className="flex-1 px-6 py-3 border-b md:border-b-0 md:border-r border-gray-100 flex flex-col items-start justify-center">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Destino</label>
                            <input
                                type="text"
                                placeholder="¿A dónde sueñas ir?"
                                className="w-full bg-transparent text-gray-900 font-bold placeholder-gray-400 focus:outline-none"
                            />
                        </div>
                        <div className="flex-1 px-6 py-3 flex flex-col items-start justify-center">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fechas</label>
                            <input
                                type="text"
                                placeholder="Fechas Aproximadas"
                                className="w-full bg-transparent text-gray-900 font-bold placeholder-gray-400 focus:outline-none"
                            />
                        </div>
                        <button className="bg-gradient-to-r from-solar-orange to-red-500 text-white font-bold rounded-full px-8 py-4 md:py-2 uppercase tracking-wider hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                            Explorar
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VentureHero;
