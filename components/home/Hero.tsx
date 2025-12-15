import React from 'react';
import Image from 'next/image';

const Hero = () => {
    return (
        <section className="relative w-full h-screen overflow-hidden flex items-center justify-center">
            {/* Background Layer (Placeholder for Video) */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
                {/* Overlay to darken image for text readability */}
                <div className="absolute inset-0 bg-black/50 mix-blend-multiply" />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 container mx-auto px-4 text-center">
                <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-tighter mb-6 animate-fade-in-up flex flex-col items-center">
                    <div className="relative w-72 h-48 md:w-[32rem] md:h-80 -mb-8 md:-mb-10">
                        <Image
                            src="/logo.png"
                            alt="Meaning Miles Logo"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                    <span className="text-3xl md:text-6xl lg:text-9xl bg-clip-text text-transparent bg-gradient-to-r from-neon-magenta via-neon-violet to-neon-orange px-4 leading-tight">
                        HAZ QUE CADA MILLA CUENTE
                    </span>
                    <span className="block text-xl md:text-5xl lg:text-6xl text-white mt-4 font-light">
                        {'>'} VIAJES CON PROPÓSITO
                    </span>
                </h1>

                <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-200 mb-10 font-light">
                    No somos una agencia de viajes. Somos arquitectos de momentos que te cambian la vida.
                    Desde la adrenalina de un festival hasta la calma de un retiro.
                </p>

                <button className="group relative px-8 py-4 bg-white text-black font-bold text-lg tracking-wider overflow-hidden transition-all hover:scale-105 active:scale-95">
                    <span className="relative z-10 transition-colors group-hover:text-white">
                        EMPIEZA TU VIAJE
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-magenta via-neon-violet to-neon-orange opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
                <svg
                    className="w-6 h-6 text-white opacity-50"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7-7-7" />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
