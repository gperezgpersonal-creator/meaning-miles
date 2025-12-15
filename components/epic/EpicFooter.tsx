import React from 'react';
import Link from 'next/link';

const EpicFooter = () => {
    return (
        <footer className="bg-fire-red py-24 text-center relative overflow-hidden">
            {/* Noise texture overlay could go here */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-multiply" />

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-5xl md:text-8xl font-black italic text-black uppercase tracking-tighter mb-8 leading-none">
                    LA VIDA ES CORTA.<br />LOS BOLETOS SE ACABAN.
                </h2>

                <div className="inline-block bg-black p-8 transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                    <p className="text-white font-bold uppercase tracking-widest mb-4 animate-pulse text-sm">Tiempo Limitado</p>
                    <Link href="/contact">
                        <button className="bg-neon-magenta text-white font-black text-2xl md:text-4xl px-12 py-6 uppercase hover:bg-white hover:text-black transition-colors italic shadow-[10px_10px_0px_rgba(255,255,255,0.2)]">
                            ASEGURA TU LUGAR AHORA
                        </button>
                    </Link>
                </div>

                <p className="mt-12 text-black/60 font-medium font-mono text-sm">
                    © 2024 MEANING MILES | EPIC DIVISION
                </p>
            </div>
        </footer>
    );
};

export default EpicFooter;
