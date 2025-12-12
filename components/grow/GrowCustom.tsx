import React from 'react';

const GrowCustom = () => {
    return (
        <section className="bg-neon-lime/90 text-black py-0 md:py-0 overflow-hidden">
            <div className="flex flex-col lg:flex-row h-auto lg:h-[600px]">
                {/* Content Side */}
                <div className="lg:w-1/2 p-12 md:p-20 flex flex-col justify-center bg-neon-lime">
                    <p className="font-mono text-sm tracking-widest mb-4 opacity-70">GROW YOUR WAY</p>
                    <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight tracking-tighter">
                        ¿No te ajustas a las fechas?
                        <span className="block opacity-50">Diseñamos tu retiro.</span>
                    </h2>
                    <p className="text-lg md:text-xl font-medium mb-12 max-w-xl leading-relaxed opacity-80">
                        Ya sea que quieras un retiro privado solo para ti, una experiencia para tu grupo de amigos o un viaje de intervención para tu equipo de trabajo.
                    </p>
                    <div>
                        <button className="px-8 py-4 border-2 border-black text-black font-bold text-lg hover:bg-black hover:text-neon-lime transition-colors duration-300 tracking-wider">
                            DISEÑAR MI EXPERIENCIA GROW &rarr;
                        </button>
                    </div>
                </div>

                {/* Visual Side */}
                <div className="lg:w-1/2 relative bg-black">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571896349842-6e53ce41e86a?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center grayscale mix-blend-luminosity hover:grayscale-0 transition-all duration-700" />
                    <div className="absolute bottom-0 left-0 p-12">
                        <div className="bg-black/80 backdrop-blur text-white p-6 max-w-sm border-l-4 border-neon-lime">
                            <p className="italic text-lg">"La mejor inversión que he hecho en mi salud mental este año."</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GrowCustom;
