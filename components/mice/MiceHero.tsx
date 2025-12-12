import React from 'react';
import Link from 'next/link';

const MiceHero = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Video Placeholder */}
            <div className="absolute inset-0 bg-black">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2669&auto=format&fit=crop')] bg-cover bg-center opacity-60 mix-blend-luminosity" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#001020]/90 via-[#001020]/50 to-transparent" />
            </div>

            {/* Navigation / Return to Home */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50">
                <Link href="/" className="group bg-black/40 backdrop-blur-md border border-white/10 hover:border-laser-blue/50 text-white/70 hover:text-white px-4 py-2 rounded-full transition-all duration-300 flex items-center gap-2 text-xs uppercase tracking-[0.1em] font-medium hover:pl-3 hover:pr-5">
                    <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    <span>Back to Meaning Miles</span>
                </Link>
            </div>

            <div className="relative z-10 container mx-auto px-4">
                <div className="max-w-4xl">
                    <p className="text-laser-blue font-bold tracking-[0.3em] uppercase mb-4 text-sm animate-fade-in-up">MICE WITH MILES</p>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-tight animate-fade-in-up delay-100">
                        <span className="block text-white">CULTURA QUE SE VIAJA.</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-laser-blue to-white">RESULTADOS QUE SE SIENTEN.</span>
                    </h1>

                    <p className="max-w-xl text-xl text-gray-300 mb-12 font-light leading-relaxed animate-fade-in-up delay-200">
                        Diseñamos incentivos, convenciones y experiencias corporativas que transforman equipos y alinean visiones.
                        <span className="block mt-2 text-white font-medium">De la logística impecable al impacto emocional.</span>
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 animate-fade-in-up delay-300">
                        <button className="bg-laser-blue text-black font-bold px-8 py-4 uppercase tracking-widest hover:bg-white transition-colors text-sm shadow-[0_0_30px_rgba(0,255,255,0.3)]">
                            Planear mi próximo evento
                        </button>
                        <button className="border border-white/30 text-white font-bold px-8 py-4 uppercase tracking-widest hover:bg-white hover:text-black transition-colors text-sm backdrop-blur-sm">
                            Ver casos de éxito
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MiceHero;
