import React from 'react';

const solutions = [
    {
        title: "INCENTIVOS DE ALTO IMPACTO",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=2670&auto=format&fit=crop", // Luxury Safari/Resort
        quote: "Premia el esfuerzo con memorias, no con objetos.",
        desc: "Viajes exclusivos para tus Top Performers. Desde safaris de lujo hasta escapadas a viñedos privados.",
        label: "VIP EXPERIENCE"
    },
    {
        title: "CONVENCIONES & SUMMITS",
        image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop", // Conference Hall
        quote: "Donde tu marca toma el escenario.",
        desc: "Logística integral para grupos grandes (50 - 500+ personas). Producción audiovisual y venues que inspiran.",
        label: "FULL PRODUCTION"
    },
    {
        title: "RETIROS EJECUTIVOS & STRATEGY",
        image: "https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?q=80&w=2670&auto=format&fit=crop", // Private retreat/Cabin
        quote: "Claridad fuera de la oficina.",
        desc: "Experiencias diseñadas para C-Suite y Directivos. Entornos privados para trazar el futuro de la empresa.",
        label: "C-SUITE ONLY"
    },
    {
        title: "TEAM BUILDING CON PROPÓSITO",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2670&auto=format&fit=crop", // Team collaboration
        quote: "Ingeniería de equipos en movimiento.",
        desc: "Olvídate de los juegos anticuados. Diseñamos retos reales y dinámicas de integración genuinas.",
        label: "COHESION"
    }
];

const MiceSolutions = () => {
    return (
        <section className="bg-[#080808] py-24">
            <div className="container mx-auto px-4">
                <div className="mb-16 border-l-4 border-laser-blue pl-6">
                    <p className="text-laser-blue font-bold tracking-[0.2em] mb-2">PORTAFOLIO B2B</p>
                    <h2 className="text-4xl md:text-5xl font-bold text-white">NUESTRAS SOLUCIONES</h2>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {solutions.map((item, idx) => (
                        <div key={idx} className="group relative h-[400px] overflow-hidden rounded-xl bg-gray-900">
                            {/* Background Image */}
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                style={{ backgroundImage: `url(${item.image})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 transition-opacity group-hover:opacity-80" />

                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="inline-block px-3 py-1 mb-4 border border-laser-blue/30 text-laser-blue text-xs font-bold tracking-widest rounded-full bg-black/50 backdrop-blur">
                                        {item.label}
                                    </span>
                                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                    <p className="text-white/90 italic font-medium mb-4">"{item.quote}"</p>

                                    <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-500 opacity-0 group-hover:opacity-100">
                                        <p className="text-gray-300 text-sm leading-relaxed mb-6 border-t border-white/10 pt-4">
                                            {item.desc}
                                        </p>
                                        <button className="text-laser-blue font-bold uppercase text-sm tracking-widest hover:text-white transition-colors flex items-center gap-2">
                                            Ver Detalles <span className="text-lg">&rarr;</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MiceSolutions;
