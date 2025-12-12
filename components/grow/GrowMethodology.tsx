import React from 'react';

const GrowMethodology = () => {
    return (
        <section className="py-24 bg-deep-charcoal border-t border-white/5">
            <div className="container mx-auto px-4 text-center mb-16">
                <h2 className="text-4xl font-bold mb-4 text-white">EL MÉTODO GROW</h2>
                <p className="text-gray-400">Más que un viaje, una estructura de bienestar.</p>
            </div>

            <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-neon-lime/30 to-transparent -z-1" />

                {[
                    { title: "1. Intención", desc: "Definimos el objetivo antes de salir. ¿Sanar? ¿Crecer? ¿Descansar?" },
                    { title: "2. Inmersión", desc: "Destinos seleccionados por su energía, silencio y aislamiento positivo." },
                    { title: "3. Guía", desc: "Coaches expertos y facilitadores viajan contigo para maximizar la experiencia." },
                    { title: "4. Integración", desc: "Herramientas para que la paz del viaje regrese contigo a casa." }
                ].map((step, idx) => (
                    <div key={idx} className="relative bg-[#1A1A1A] p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-white/5 hover:border-neon-lime/30 group">
                        <div className="w-16 h-16 bg-black rounded-full border-2 border-neon-lime flex items-center justify-center text-neon-lime font-bold text-2xl mb-6 mx-auto relative z-10 group-hover:bg-neon-lime group-hover:text-black transition-colors">
                            {idx + 1}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3 text-center">{step.title.split('. ')[1]}</h3>
                        <p className="text-gray-400 text-sm text-center leading-relaxed">
                            {step.desc}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default GrowMethodology;
