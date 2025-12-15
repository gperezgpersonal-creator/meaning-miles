import React from 'react';

const events = [
    {
        id: 1,
        title: "Tomorrowland 2025",
        subtitle: "Bélgica",
        category: "MUSIC & FESTIVALS",
        image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=2070&q=80", // Alternative Tomorrowland/Festival
        includes: "Full Madness Pass + DreamVille + Vuelos",
        price: "Desde $1,800 USD",
        urgent: "Últimos Lugares"
    },
    {
        id: 2,
        title: "World Tour: Coldplay",
        subtitle: "Londres, Wembley",
        category: "MUSIC & FESTIVALS",
        image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=2070&q=80", // Alternative Coldplay/Concert
        includes: "Boleto Garantizado + Hotel 4* + Traslados",
        price: "Desde $950 USD",
        urgent: "Venta Flash"
    },
    {
        id: 3,
        title: "F1 Gran Premio",
        subtitle: "Las Vegas",
        category: "SPORTS & ADRENALINE",
        image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=2670&auto=format&fit=crop", // Car Racing
        includes: "Grada Principal / Paddock Club + Hospedaje",
        price: "Desde $2,200 USD",
        urgent: null
    },
    {
        id: 4,
        title: "Champions League Final",
        subtitle: "Munich 2025",
        category: "SPORTS & ADRENALINE",
        image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=2670&q=80", // Soccer Stadium detailed
        includes: "Entrada Oficial + Hospitality + Vuelo",
        price: "Cotizar Ahora",
        urgent: "Waitlist Abierta"
    }
];

const EpicCalendar = () => {
    return (
        <section className="bg-deep-charcoal py-24">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-black italic text-white uppercase tracking-tighter mb-2">
                            PRÓXIMAS SALIDAS <span className="text-transparent bg-clip-text bg-gradient-to-r from-fire-red to-neon-orange">ÉPICAS</span>
                        </h2>
                        <p className="text-white text-lg font-medium">Elige tu dosis de adrenalina.</p>
                    </div>
                    <button className="hidden md:block text-neon-magenta font-bold uppercase tracking-widest hover:text-white transition-colors">
                        Ver Calendario Completo &rarr;
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {events.map((event) => (
                        <div key={event.id} className="group relative h-[500px] overflow-hidden bg-black border border-white/10 hover:border-fire-red transition-all duration-300">
                            {/* Image */}
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0" style={{ backgroundImage: `url(${event.image})` }} />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                            {/* Urgent Tag */}
                            {event.urgent && (
                                <div className="absolute top-4 right-4 bg-fire-red text-white text-xs font-black uppercase px-3 py-1 tracking-widest animate-pulse">
                                    {event.urgent}
                                </div>
                            )}

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black to-transparent">
                                <p className="text-neon-magenta text-xs font-bold tracking-widest uppercase mb-1">{event.category}</p>
                                <h3 className="text-3xl font-black italic text-white mb-1 uppercase leading-none">{event.title}</h3>
                                <p className="text-white font-medium mb-4">{event.subtitle}</p>

                                <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                                    <p className="text-gray-400 text-sm mb-2 border-t border-white/20 pt-2">{event.includes}</p>
                                    <p className="text-fire-red font-bold text-lg mb-4">{event.price}</p>
                                    <button className="w-full bg-white text-black font-black uppercase py-3 hover:bg-fire-red hover:text-white transition-colors italic tracking-wider">
                                        VER PAQUETES
                                    </button>
                                </div>
                                <div className="group-hover:hidden mt-2">
                                    <span className="text-gray-400 text-sm font-bold uppercase cursor-pointer hover:text-white">+ Info</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EpicCalendar;
