"use client";
import React, { useState } from 'react';
import Link from 'next/link';

const experiences = [
    {
        id: 1,
        title: "Deep Reset: Patagonia",
        category: "anti-burnout",
        categoryLabel: "RETIROS ANTI-BURNOUT",
        image: "https://images.unsplash.com/photo-1549877452-9c387954fbc2?q=80&w=2670&auto=format&fit=crop",
        description: "5 días de desconexión digital total y coaching de productividad consciente.",
        idealFor: "Ejecutivos y emprendedores saturados.",
        price: "Desde $2,500 USD",
        featured: true
    },
    {
        id: 2,
        title: "Silence & Soul: Marruecos",
        category: "espiritualidad",
        categoryLabel: "ESPIRITUALIDAD & SILENCIO",
        image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?q=80&w=2670&auto=format&fit=crop",
        description: "Viaje de introspección, meditación y silencio guiado en el desierto.",
        idealFor: "Buscadores de propósito y claridad.",
        price: "Desde $1,800 USD",
        featured: false
    },
    {
        id: 3,
        title: "Us, Again: Costa Rica",
        category: "parejas",
        categoryLabel: "PAREJAS & CONEXIÓN",
        image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?q=80&w=2670&auto=format&fit=crop",
        description: "Un programa para parejas que quieren salir de la rutina y reconectar profundamente.",
        idealFor: "Aniversarios o renovación de votos.",
        price: "Consultar Paquete",
        featured: false
    },
    {
        id: 4,
        title: "Peak Performance: Alpes",
        category: "productividad",
        categoryLabel: "PRODUCTIVIDAD & LIDERAZGO",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2670&auto=format&fit=crop",
        description: "Reto físico y mental para potenciar tu liderazgo y toma de decisiones.",
        idealFor: "Líderes que buscan nuevos límites.",
        price: "Desde $3,200 USD",
        featured: true
    }
];

const GrowCatalog = () => {
    const [filter, setFilter] = useState('all');

    const filteredExperiences = filter === 'all'
        ? experiences
        : experiences.filter(exp => exp.category === filter);

    return (
        <section className="py-24 bg-[#0F0F0F]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <p className="text-neon-lime font-mono text-sm tracking-widest mb-2">CATÁLOGO 2024/25</p>
                        <h2 className="text-4xl md:text-5xl font-bold text-white">ELIGE TU CAMINO</h2>
                    </div>

                    {/* Filter Tabs */}
                    <div className="flex flex-wrap gap-2">
                        {['all', 'anti-burnout', 'espiritualidad', 'parejas', 'productividad'].map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-4 py-2 rounded-full border transition-all text-sm uppercase font-medium tracking-wide
                                    ${filter === cat
                                        ? 'bg-neon-lime text-black border-neon-lime'
                                        : 'bg-transparent text-gray-400 border-gray-700 hover:border-white hover:text-white'
                                    }`}
                            >
                                {cat === 'all' ? 'Ver Todos' : cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredExperiences.map((exp) => (
                        <div key={exp.id} className="group relative h-[450px] rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-neon-lime/50 transition-colors">
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${exp.image})` }} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90 transition-opacity group-hover:opacity-80" />

                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                <span className="absolute top-6 left-6 px-3 py-1 bg-black/60 backdrop-blur text-neon-lime text-xs font-bold tracking-wider rounded-full border border-neon-lime/20">
                                    {exp.price}
                                </span>

                                <p className="text-neon-lime text-xs font-bold tracking-widest uppercase mb-2 opacity-80">{exp.categoryLabel}</p>
                                <h3 className="text-2xl font-bold text-white mb-2 leading-tight group-hover:text-neon-lime transition-colors">{exp.title}</h3>

                                <div className="h-0 overflow-hidden group-hover:h-auto transition-all duration-300">
                                    <p className="text-gray-300 text-sm mb-2 mt-2">{exp.description}</p>
                                    <p className="text-xs text-gray-400 mb-4"><span className="text-white">Ideal para:</span> {exp.idealFor}</p>

                                    {exp.id === 1 ? (
                                        <Link href="/grow/deep-reset-patagonia" className="block w-full text-center py-3 bg-neon-lime text-black font-bold text-sm tracking-wider hover:bg-white transition-colors">
                                            VER ITINERARIO
                                        </Link>
                                    ) : (
                                        <button className="w-full py-3 bg-neon-lime text-black font-bold text-sm tracking-wider hover:bg-white transition-colors">
                                            VER ITINERARIO
                                        </button>
                                    )}
                                </div>
                                <div className="group-hover:hidden transition-all duration-300">
                                    <p className="text-xs text-gray-400 mt-2 flex items-center gap-2">
                                        Ver detalles <span className="text-neon-lime">&rarr;</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GrowCatalog;
