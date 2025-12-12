"use client";

import React, { useState } from 'react';
import Link from 'next/link';

const verticals = [
    {
        id: 'epic',
        title: 'EPIC MILES',
        subtitle: 'Adrenalina Pura',
        description: 'Festivales, Deportes y Conciertos.',
        color: 'text-neon-magenta',
        borderColor: 'border-neon-magenta',
        bgGradient: 'from-neon-magenta/20 to-transparent',
        buttonColor: 'bg-neon-magenta',
        image: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=2070&auto=format&fit=crop', // Concert
        cta: 'VIVE LO ÉPICO',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        )
    },
    {
        id: 'grow',
        title: 'GROW MILES',
        subtitle: 'Pausa y Reinicia',
        description: 'Retiros, Wellness y Anti-Burnout.',
        color: 'text-neon-lime',
        borderColor: 'border-neon-lime',
        bgGradient: 'from-neon-lime/20 to-transparent',
        buttonColor: 'bg-neon-lime',
        image: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=2025&auto=format&fit=crop', // Nature
        cta: 'RECONECTA',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
        )
    },
    {
        id: 'mice',
        title: 'MICE WITH MILES',
        subtitle: 'Poder Colectivo',
        description: 'Convenciones, Incentivos y Experiencias.',
        color: 'text-neon-violet',
        borderColor: 'border-neon-violet',
        bgGradient: 'from-neon-violet/20 to-transparent',
        buttonColor: 'bg-neon-violet',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop', // Corporate event
        cta: 'IMPULSA TU EMPRESA',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
        )
    },
    {
        id: 'venture',
        title: 'VENTURE MILES',
        subtitle: 'Tu Mundo, Tus Reglas',
        description: 'Vacaciones a medida y escapadas perfectas.',
        color: 'text-neon-orange',
        borderColor: 'border-neon-orange',
        bgGradient: 'from-neon-orange/20 to-transparent',
        buttonColor: 'bg-neon-orange',
        image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop', // Adventure/Travel
        cta: 'ESCÁPATE',
        icon: (
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
        )
    }
];

const PrismSection = () => {
    const [activeId, setActiveId] = useState('epic');

    return (
        <section className="h-[800px] bg-black flex flex-col md:flex-row overflow-hidden">
            {verticals.map((vertical) => {
                const isActive = activeId === vertical.id;

                return (
                    <div
                        key={vertical.id}
                        onMouseEnter={() => setActiveId(vertical.id)}
                        className={`
              relative h-full transition-all duration-500 ease-in-out cursor-pointer overflow-hidden border-b md:border-b-0 md:border-r border-white/10
              ${isActive ? 'flex-[4]' : 'flex-1'}
            `}
                    >
                        {/* Background Image with Dark Overlay */}
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                            style={{ backgroundImage: `url(${vertical.image})` }}
                        >
                            <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${isActive ? 'bg-black/40' : 'bg-black/70'}`} />
                        </div>

                        {/* Content Container */}
                        <div className="relative z-10 h-full flex flex-col justify-end p-8">

                            {/* Collapsed State Title (Vertical Text on Desktop) */}
                            <div className={`
                absolute top-8 left-8 transition-opacity duration-300
                ${isActive ? 'opacity-0' : 'opacity-100'}
              `}>
                                <div className={`${vertical.color} mb-4`}>{vertical.icon}</div>
                                <h3 className={`text-2xl font-bold text-white md:writing-vertical-rl md:rotate-180 uppercase tracking-widest`}>
                                    {vertical.title}
                                </h3>
                            </div>

                            {/* Expanded State Content */}
                            <div className={`
                transition-all duration-500 transform
                ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 hidden md:block'}
              `}>
                                <div className={`${vertical.color} mb-6`}>
                                    {vertical.icon}
                                </div>

                                <h3 className={`text-4xl md:text-6xl font-bold text-white mb-2 uppercase italic`}>
                                    {vertical.title}
                                </h3>

                                <p className={`text-xl md:text-2xl ${vertical.color} font-medium mb-4`}>
                                    {vertical.subtitle}
                                </p>

                                <p className="text-gray-300 text-lg mb-8 max-w-md">
                                    {vertical.description}
                                </p>

                                {vertical.id === 'grow' ? (
                                    <Link href="/grow">
                                        <button className={`
                                        ${vertical.buttonColor} text-black font-bold px-8 py-3 
                                        hover:bg-white transition-colors duration-300 uppercase tracking-wider
                                        `}>
                                            {vertical.cta}
                                        </button>
                                    </Link>
                                ) : vertical.id === 'epic' ? (
                                    <Link href="/epic">
                                        <button className={`
                                        ${vertical.buttonColor} text-black font-bold px-8 py-3 
                                        hover:bg-white transition-colors duration-300 uppercase tracking-wider
                                        `}>
                                            {vertical.cta}
                                        </button>
                                    </Link>
                                ) : vertical.id === 'mice' ? (
                                    <Link href="/mice">
                                        <button className={`
                                        ${vertical.buttonColor} text-black font-bold px-8 py-3 
                                        hover:bg-white transition-colors duration-300 uppercase tracking-wider
                                        `}>
                                            {vertical.cta}
                                        </button>
                                    </Link>
                                ) : vertical.id === 'venture' ? (
                                    <Link href="/venture">
                                        <button className={`
                                        ${vertical.buttonColor} text-black font-bold px-8 py-3 
                                        hover:bg-white transition-colors duration-300 uppercase tracking-wider
                                        `}>
                                            {vertical.cta}
                                        </button>
                                    </Link>
                                ) : (
                                    <button className={`
                                    ${vertical.buttonColor} text-black font-bold px-8 py-3 
                                    hover:bg-white transition-colors duration-300 uppercase tracking-wider
                                    `}>
                                        {vertical.cta}
                                    </button>
                                )}
                            </div>
                        </div>

                        {/* Neon Border on active */}
                        {isActive && (
                            <div className={`absolute inset-0 border-2 ${vertical.borderColor} pointer-events-none opacity-50`} />
                        )}
                    </div>
                );
            })}
        </section>
    );
};

export default PrismSection;
