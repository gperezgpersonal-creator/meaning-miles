import React from 'react';

const collections = [
    {
        title: "HONEYMOONERS",
        subtitle: "Romance",
        image: "https://images.unsplash.com/photo-1540206351-d6465b3ac5c1?q=80&w=2600&auto=format&fit=crop", // Overwater Bungalow/Maldives
        desc: "El inicio perfecto para su historia juntos. Detalles románticos, privacidad y destinos de ensueño.",
        cta: "VER LUNAS DE MIEL",
        cols: "md:col-span-2",
        color: "text-rose-500"
    },
    {
        title: "FAMILY FUN",
        subtitle: "Familias / Disney",
        image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2600&auto=format&fit=crop", // Disney Castle Logic
        desc: "Magia para ellos, descanso para ti. Logística pensada para que todos disfruten.",
        cta: "VER DISNEY Y PLAYAS",
        cols: "md:col-span-1",
        color: "text-blue-500"
    },
    {
        title: "EUROTRIPS & CULTURA",
        subtitle: "Exploradores",
        image: "https://images.unsplash.com/photo-1520175480921-4edfa2983e0f?q=80&w=2600&auto=format&fit=crop", // Cinque Terre/Italy
        desc: "Historia, gastronomía y arte. Circuitos diseñados para ver lo imperdible y descubrir lo secreto.",
        cta: "DESCUBRIR EL MUNDO",
        cols: "md:col-span-1",
        color: "text-warm-ochre"
    },
    {
        title: "QUICK ESCAPES",
        subtitle: "Fin de Semana",
        image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=2600&auto=format&fit=crop", // Lake/Nature Weekend
        desc: "¿Necesitas un respiro ya? Escapadas cortas para recargar energía sin ir muy lejos.",
        cta: "ESCAPADAS EXPRESS",
        cols: "md:col-span-2",
        color: "text-green-600"
    }
];

const VentureCollections = () => {
    return (
        <section className="bg-white py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <p className="text-caribbean-turquoise font-bold tracking-[0.2em] uppercase mb-2 text-sm">COLECCIONES</p>
                    <h2 className="text-4xl md:text-6xl font-black text-gray-900">ENCUENTRA TU ESTILO</h2>
                </div>

                <div className="grid md:grid-cols-3 gap-6 h-auto md:h-[800px]">
                    {collections.map((item, idx) => (
                        <div key={idx} className={`relative group overflow-hidden rounded-3xl cursor-pointer ${item.cols} bg-gray-100 min-h-[300px]`}>
                            {/* Background Image */}
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${item.image})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity group-hover:opacity-90" />

                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <p className={`font-bold text-xs uppercase tracking-widest mb-2 ${item.color} bg-white/90 backdrop-blur px-3 py-1 inline-block rounded-full`}>
                                    {item.subtitle}
                                </p>
                                <h3 className="text-3xl font-black text-white mb-2 leading-none">{item.title}</h3>

                                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300 opacity-0 group-hover:opacity-100">
                                    <p className="text-gray-200 text-sm font-medium leading-relaxed mb-6 mt-4 max-w-md">
                                        {item.desc}
                                    </p>
                                    <button className="bg-white text-gray-900 font-bold px-6 py-3 rounded-full hover:bg-solar-orange hover:text-white transition-colors text-sm uppercase tracking-wide">
                                        {item.cta}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VentureCollections;
