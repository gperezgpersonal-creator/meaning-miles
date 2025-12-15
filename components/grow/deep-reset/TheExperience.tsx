"use client";
import React, { useState, useEffect, useRef } from 'react';

const content = [
    {
        title: "La Ceremonia de Desconexión",
        desc: "Al llegar al lodge, entregarás tus dispositivos. Serán guardados en una caja de seguridad hasta el día 5. Sin excepciones. Sentirás ansiedad las primeras 4 horas. Después, sentirás una libertad que no has sentido en años.",
        image: "https://images.unsplash.com/photo-1519681393798-38e43269d877?q=80&w=2670&auto=format&fit=crop"
    },
    {
        title: "Productividad Consciente",
        desc: "Talleres diarios para reconfigurar cómo trabajas. Aprenderás a entrar en Flow State a voluntad y a eliminar la adicción a la dopamina digital. No es trabajar más, es trabajar con intención.",
        image: "https://images.unsplash.com/photo-1499750310159-52f8fdeb87fe?q=80&w=2526&auto=format&fit=crop"
    },
    {
        title: "Entorno de Alto Impacto",
        desc: "La naturaleza salvaje de la Patagonia no es decorativa; es parte de la terapia. La inmensidad te obliga a poner tus problemas en perspectiva. Frente a un glaciar milenario, tu deadline del martes pierde importancia.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2670&auto=format&fit=crop"
    }
];

const TheExperience = () => {
    const [activeImage, setActiveImage] = useState(content[0].image);

    // Simple intersection observer logic could go here, or just simple hover for MVP sticky behavior
    // For this implementation, we'll use a refined sticky layout where the image stays fixed.

    return (
        <section className="bg-black py-24 md:py-32">
            <div className="container mx-auto px-4">
                <div className="mb-24 text-center">
                    <p className="text-neon-lime font-bold tracking-[0.2em] uppercase mb-4 text-sm">LA EXPERIENCIA</p>
                    <h3 className="text-4xl md:text-6xl font-black text-white leading-none">
                        Radicalmente<br />Desconectados.
                    </h3>
                </div>

                <div className="flex flex-col md:flex-row gap-12 lg:gap-24 relative">
                    {/* Left: Sticky Image */}
                    <div className="hidden md:block w-1/2 h-screen sticky top-0 flex items-center">
                        <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                                style={{ backgroundImage: `url(${activeImage})` }}
                            />
                            <div className="absolute inset-0 bg-black/20" />

                            {/* Overlay UI */}
                            <div className="absolute bottom-8 left-8 right-8 bg-black/60 backdrop-blur-xl p-6 border border-white/10 rounded-xl">
                                <div className="flex items-center gap-4 text-white font-mono text-sm">
                                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                                    OFFLINE MODE ACTIVE
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Scrolling Content */}
                    <div className="w-full md:w-1/2 py-12 md:py-[10vh]">
                        {content.map((item, idx) => (
                            <div
                                key={idx}
                                className="min-h-screen flex flex-col justify-center group"
                                onMouseEnter={() => setActiveImage(item.image)}
                            >
                                <div className="md:hidden mb-6 rounded-2xl overflow-hidden aspect-video relative">
                                    <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }} />
                                </div>

                                <h4 className="text-3xl font-bold text-white mb-6 group-hover:text-neon-lime transition-colors">
                                    {item.title}
                                </h4>
                                <p className="text-xl text-gray-400 leading-relaxed font-light">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TheExperience;
