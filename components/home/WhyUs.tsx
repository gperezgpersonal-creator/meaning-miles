import React from 'react';

const differentiators = [
    {
        number: '01',
        title: 'Logística Invisible',
        description: 'Vuelos, hoteles, accesos VIP. Todo está resuelto antes de que lo pidas. Tú solo preséntate.'
    },
    {
        number: '02',
        title: 'Acceso Global',
        description: 'Tenemos las llaves de las puertas correctas en más de 10 países. No eres un turista, eres un invitado.'
    },
    {
        number: '03',
        title: 'Curaduría Humana',
        description: 'No usamos algoritmos para planear tu viaje. Usamos empatía, experiencia y pasión.'
    }
];

const WhyUs = () => {
    return (
        <section className="py-24 bg-deep-charcoal relative overflow-hidden">
            {/* Texture Overlay (Simulated with noise pattern URL or CSS radial gradient) */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-neon-violet)_0%,_transparent_70%)] opacity-5 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center md:text-left">
                    <span className="text-white block">¿POR QUÉ</span>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-lime to-neon-orange">
                        MEANING MILES?
                    </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {differentiators.map((item, index) => (
                        <div key={index} className="group relative p-8 border border-white/10 hover:border-white/30 transition-colors duration-300 bg-white/5 backdrop-blur-sm">
                            <span className="text-7xl font-bold text-white/10 absolute -top-10 right-4 group-hover:text-neon-lime/20 transition-colors duration-300">
                                {item.number}.
                            </span>

                            <h3 className="text-2xl font-bold text-white mb-4 relative z-10 group-hover:text-neon-lime transition-colors duration-300">
                                {item.title}
                            </h3>

                            <p className="text-gray-400 leading-relaxed relative z-10 group-hover:text-gray-200 transition-colors duration-300">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
