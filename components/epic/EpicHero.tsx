import React from 'react';
import Link from 'next/link';

const EpicHero = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 bg-black">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1459749411177-d4a428c3e8cb?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-70 mix-blend-hard-light" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
            </div>

            {/* Navigation / Return to Home */}
            <div className="absolute top-6 left-6 z-20">
                <Link href="/" className="text-white/70 hover:text-neon-magenta transition-colors duration-300 flex items-center gap-2 text-sm uppercase tracking-widest font-medium">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Meaning Miles Home
                </Link>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic tracking-tighter mb-6 font-heading transform -skew-x-6">
                    <span className="block text-white mb-2" style={{ textShadow: '4px 4px 0px #FF00FF' }}>VIVE LA HISTORIA.</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-magenta via-fire-red to-neon-orange">NO LA VEAS POR TV.</span>
                </h1>

                <p className="max-w-3xl mx-auto text-xl md:text-2xl text-gray-200 mb-12 font-medium italic">
                    Te llevamos a los eventos más codiciados del planeta. Conciertos, Festivales, F1, Champions League.
                    <span className="block mt-2 text-neon-magenta">Nosotros conseguimos los boletos. Tú pones la emoción.</span>
                </p>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-md p-2 rounded-full border border-white/20 flex flex-col md:flex-row gap-2">
                    <input
                        type="text"
                        placeholder="¿Qué quieres ver? (Ej: Coldplay, F1, NFL...)"
                        className="flex-1 bg-transparent text-white px-6 py-4 rounded-full focus:outline-none placeholder-gray-400 font-medium text-lg"
                    />
                    <button className="bg-gradient-to-r from-neon-magenta to-fire-red text-white font-black italic text-lg px-10 py-4 rounded-full hover:scale-105 transition-transform shadow-[0_0_30px_rgba(255,0,255,0.4)] uppercase tracking-wider">
                        BUSCAR EXPERIENCIA &rarr;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default EpicHero;
