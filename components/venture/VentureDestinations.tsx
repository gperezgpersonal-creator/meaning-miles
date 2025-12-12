import React from 'react';

const destinations = [
    {
        title: "Japón en Cerezos",
        desc: "La primavera más fotogénica del mundo.",
        image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=2670&auto=format&fit=crop"
    },
    {
        title: "Verano en Grecia",
        desc: "Azul, blanco y atardeceres infinitos.",
        image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=2574&auto=format&fit=crop"
    },
    {
        title: "Auroras Boreales",
        desc: "La caza de luces en Islandia.",
        image: "https://images.unsplash.com/photo-1579033461380-adb47c3eb938?q=80&w=2564&auto=format&fit=crop"
    }
];

const VentureDestinations = () => {
    return (
        <section className="bg-warm-ochre/10 py-24 border-t border-warm-ochre/20">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-2">
                            ¿NO SABES A DÓNDE IR?
                        </h2>
                        <p className="text-gray-600 text-xl font-serif italic">Tendencias para esta temporada:</p>
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {destinations.map((item, idx) => (
                        <div key={idx} className="group cursor-pointer">
                            <div className="overflow-hidden rounded-2xl mb-6 shadow-lg aspect-[4/5] relative">
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                    style={{ backgroundImage: `url(${item.image})` }}
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-solar-orange transition-colors">{item.title}</h3>
                            <p className="text-gray-600 font-medium">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <button className="bg-transparent border-2 border-solar-orange text-solar-orange font-bold rounded-full px-10 py-4 hover:bg-solar-orange hover:text-white transition-colors uppercase tracking-widest text-sm inline-flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        Descargar Guía de Destinos 2025
                    </button>
                </div>
            </div>
        </section>
    );
};

export default VentureDestinations;
