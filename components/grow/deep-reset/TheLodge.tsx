import React from 'react';

const TheLodge = () => {
    return (
        <section className="bg-black py-24 relative overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 relative z-10">
                    <div>
                        <p className="text-gray-500 font-bold tracking-[0.2em] uppercase mb-4 text-sm">EL SANTUARIO</p>
                        <h2 className="text-4xl md:text-6xl font-black text-white">Tu Refugio:<br /> "The Gray Glacier"</h2>
                    </div>
                </div>

                {/* Modern Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-[800px] md:h-[600px]">

                    {/* Main Item: Large */}
                    <div className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

                        <div className="absolute bottom-0 left-0 p-8 transform transition-transform duration-500 group-hover:-translate-y-2">
                            <h3 className="text-3xl font-bold text-white mb-2">Vistas al Glaciar</h3>
                            <p className="text-gray-300 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                Despierta frente a la eternidad. Sin pantallas que interrumpan.
                            </p>
                        </div>
                    </div>

                    {/* Secondary Item: Top Right */}
                    <div className="md:col-span-2 relative rounded-3xl overflow-hidden group cursor-pointer">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                        <div className="absolute bottom-6 left-6">
                            <span className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm text-white font-bold uppercase border border-white/20">
                                Spa & Wellness Area
                            </span>
                        </div>
                    </div>

                    {/* Small Item 1 */}
                    <div className="relative rounded-3xl overflow-hidden group cursor-pointer">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/40" />
                        <div className="absolute bottom-6 left-6">
                            <h4 className="text-white font-bold text-lg">Brain Food</h4>
                        </div>
                    </div>

                    {/* Small Item 2 */}
                    <div className="relative rounded-3xl overflow-hidden group bg-[#111] flex items-center justify-center border border-white/10 hover:border-neon-lime/50 transition-colors">
                        <div className="text-center p-6">
                            <p className="text-5xl mb-2">🔇</p>
                            <h4 className="text-gray-300 font-bold mb-1">Silence Zones</h4>
                            <p className="text-xs text-gray-500">Áreas de silencio absoluto</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TheLodge;
