import React from 'react';

const EpicGuarantee = () => {
    return (
        <section className="relative py-24 border-b border-white/10 overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-b from-black via-black/90 to-black" />
            <div className="relative z-10 container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-black italic text-white uppercase tracking-tighter mb-4">
                        THE EPIC <span className="text-neon-magenta">GUARANTEE</span>
                    </h2>
                    <p className="text-gray-400 text-lg uppercase tracking-widest font-bold">Acceso Total. Logística Cero.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            title: "Sold Out?",
                            subtitle: "No para nosotros",
                            desc: "Tenemos acceso a boletería oficial y zonas VIP incluso cuando el evento parece agotado."
                        },
                        {
                            title: "Todo Resuelto",
                            subtitle: "Logística Impecable",
                            desc: "Vuelos, traslados al estadio/venue y hoteles estratégicos. Olvídate de buscar taxi a la salida."
                        },
                        {
                            title: "Sin Riesgos",
                            subtitle: "Experiencia Garantizada",
                            desc: "Viajas con respaldo. Si pasa algo, Meaning Miles responde. Cero fraudes, 100% adrenalina."
                        }
                    ].map((item, idx) => (
                        <div key={idx} className="bg-[#111] p-8 rounded-none border-l-4 border-neon-magenta hover:bg-[#1a1a1a] transition-colors group">
                            <div className="w-12 h-12 bg-neon-magenta/20 text-neon-magenta flex items-center justify-center rounded-full mb-6 group-hover:bg-neon-magenta group-hover:text-black transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-1 uppercase italic">{item.title}</h3>
                            <h4 className="text-neon-magenta text-sm font-bold uppercase tracking-wider mb-4">{item.subtitle}</h4>
                            <p className="text-gray-400 leading-relaxed font-medium">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EpicGuarantee;
