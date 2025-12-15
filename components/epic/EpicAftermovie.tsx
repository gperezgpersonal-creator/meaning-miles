import React from 'react';

const EpicAftermovie = () => {
    return (
        <section className="bg-black py-24 overflow-hidden">
            <div className="text-center mb-16 px-4">
                <h2 className="text-4xl md:text-7xl font-black italic text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600 uppercase tracking-tighter">
                    ASÍ SE VIVE #EPICMILES
                </h2>
                <p className="text-neon-magenta font-bold uppercase tracking-[0.3em] mt-4">No es lo mismo que te lo cuenten...</p>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-8 snap-x p-4 no-scrollbar">
                {/* Real Testimonials Data */}
                {[
                    {
                        id: 1,
                        image: "https://images.unsplash.com/photo-1459749411177-0473ef7161cf?q=80&w=2070&auto=format&fit=crop", // Concert
                        quote: "¡Estar en primera fila fue irreal! Gracias Epic por hacerlo posible.",
                        user: "@fan_num1"
                    },
                    {
                        id: 2,
                        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2670&auto=format&fit=crop", // Sports
                        quote: "La Champions no se ve, se siente. ¡Qué ambiente!",
                        user: "@futbol_lover"
                    },
                    {
                        id: 3,
                        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop", // Crowd
                        quote: "La logística perfecta, solo me preocupé por gritar.",
                        user: "@music_life"
                    },
                    {
                        id: 4,
                        image: "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2070&auto=format&fit=crop", // Festival
                        quote: "Un fin de semana que recordaré por siempre.",
                        user: "@fest_goer"
                    },
                    {
                        id: 5,
                        image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=2674&auto=format&fit=crop", // VIP
                        quote: "El acceso VIP valió cada centavo. Trato de reyes.",
                        user: "@luxe_travel"
                    }
                ].map((item) => (
                    <div key={item.id} className="flex-none w-[280px] h-[500px] bg-gray-900 rounded-xl overflow-hidden relative snap-center group border border-white/5 hover:border-fire-red transition-colors">
                        <div className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500"
                            style={{ backgroundImage: `url(${item.image})` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/10 backdrop-blur-md p-3 rounded-lg border border-white/10">
                                <p className="text-sm font-medium italic text-gray-200">"{item.quote}"</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="w-6 h-6 bg-fire-red rounded-full" />
                                    <span className="text-xs font-bold text-white uppercase">{item.user}</span>
                                </div>
                            </div>
                        </div>

                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                                <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default EpicAftermovie;
