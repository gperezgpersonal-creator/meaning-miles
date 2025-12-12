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
                {/* Mock Video Cards - Vertical Aspect Ratio */}
                {[1, 2, 3, 4, 5].map((item) => (
                    <div key={item} className="flex-none w-[280px] h-[500px] bg-gray-900 rounded-xl overflow-hidden relative snap-center group border border-white/5 hover:border-fire-red transition-colors">
                        <div className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500"
                            style={{ backgroundImage: `url(https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2670&auto=format&fit=crop)` }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />

                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/10 backdrop-blur-md p-3 rounded-lg border border-white/10">
                                <p className="text-sm font-medium italic text-gray-200">"¡La mejor noche de mi vida! Gracias por el Meet & Greet."</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="w-6 h-6 bg-fire-red rounded-full" />
                                    <span className="text-xs font-bold text-white uppercase">@usuario{item}</span>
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
