import React from 'react';

const Manifesto = () => {
    return (
        <section className="py-24 md:py-32 bg-deep-charcoal relative overflow-hidden">
            {/* Decorative blurred glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-neon-lime/5 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-magenta/5 rounded-full blur-[128px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center md:text-left">
                    <h2 className="text-neon-lime text-sm md:text-base font-bold tracking-[0.2em] uppercase mb-8">
                        La Filosofía
                    </h2>

                    <div className="space-y-8">
                        <p className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight text-white">
                            El turismo convencional es <span className="text-gray-500 line-through decoration-neon-magenta/50 decoration-2">aburrido</span>.
                            Te venden boletos, nosotros diseñamos <span className="text-neon-orange font-normal">memorias</span>.
                        </p>

                        <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-3xl">
                            Creemos que cada milla debe tener un <span className="text-neon-violet font-medium">significado</span>.
                            Ya sea para gritar en un estadio, sanar tu mente o fortalecer a tu empresa, en
                            <span className="text-white font-medium"> Meaning Miles</span> nos encargamos de la logística aburrida para que tú te dediques a lo único importante: <span className="italic text-white">Vivirlo.</span>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Manifesto;
