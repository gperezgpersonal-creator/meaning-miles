import React from 'react';

const MicePainPoint = () => {
    return (
        <section className="bg-black py-24 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-laser-blue/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                        No más eventos de <br />
                        <span className="text-gray-600 line-through decoration-laser-blue decoration-4">PowerPoint y Café</span>.
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="bg-[#111] p-10 rounded-2xl border border-white/5 hover:border-laser-blue/30 transition-colors">
                        <p className="text-lg text-gray-300 leading-relaxed font-light mb-6">
                            La mayoría de los eventos corporativos se olvidan a la semana siguiente.
                            Nosotros creemos que una convención o un viaje de incentivo es <strong className="text-white">una herramienta de inversión</strong>.
                        </p>
                        <p className="text-xl text-white font-medium">
                            Si vas a mover a tu equipo, asegúrate de que regresen cambiados.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            "Fortalecemos la cultura organizacional.",
                            "Aumentamos la retención de talento.",
                            "Generamos networking real."
                        ].map((item, idx) => (
                            <div key={idx} className="flex items-center gap-4 group">
                                <div className="w-12 h-1 bg-gray-800 group-hover:bg-laser-blue transition-colors duration-500 rounded-full" />
                                <span className="text-xl md:text-2xl font-light text-gray-400 group-hover:text-white transition-colors">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MicePainPoint;
