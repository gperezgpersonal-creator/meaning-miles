import React from 'react';

const EpicCustom = () => {
    return (
        <section className="bg-[url('https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            {/* Abstract Visuals */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fire-red/20 rounded-full blur-[128px] pointer-events-none" />

            <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
                <div className="border-2 border-neon-magenta/50 p-12 max-w-4xl relative bg-black/50 backdrop-blur-sm">
                    {/* Decorative corners */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-neon-magenta" />
                    <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-neon-magenta" />
                    <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-neon-magenta" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-neon-magenta" />

                    <h2 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter mb-6 relative z-10">
                        ¿NO ENCUENTRAS <span className="text-neon-orange">TU EVENTO</span>?
                    </h2>
                    <p className="text-xl text-gray-300 mb-8 font-medium max-w-2xl mx-auto">
                        Desde el Carnaval de Río hasta la final de Wimbledon. Si existe entrada, te llevamos.
                        <span className="block mt-4 text-sm text-gray-500 uppercase tracking-widest">Ideal para grupos, despedidas y fans reales.</span>
                    </p>

                    <button className="bg-transparent border-2 border-neon-magenta text-neon-magenta font-black text-lg px-10 py-4 uppercase tracking-widest hover:bg-neon-magenta hover:text-black transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,255,0.2)]">
                        Solicitar Cotización Personalizada &rarr;
                    </button>
                </div>
            </div>
        </section>
    );
};

export default EpicCustom;
