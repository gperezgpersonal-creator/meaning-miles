import React from 'react';

const GrowProblemSolution = () => {
    return (
        <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-neon-lime/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
                            ¿Vives en <span className="text-neon-lime">piloto automático</span>?
                        </h2>
                        <div className="space-y-6 text-lg text-gray-300 font-light">
                            <p>
                                Vivimos acelerados. Productividad tóxica, notificaciones infinitas y desconexión interior.
                                En <span className="text-white font-medium">Grow Miles</span>, cambiamos el guion.
                            </p>
                            <ul className="space-y-4 mt-8">
                                <li className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-deep-charcoal border border-neon-lime/30 flex items-center justify-center text-neon-lime shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                                    </div>
                                    <span className="text-xl"><strong className="text-white">No es turismo:</strong> Es transformación personal.</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-deep-charcoal border border-neon-lime/30 flex items-center justify-center text-neon-lime shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                                    </div>
                                    <span className="text-xl"><strong className="text-white">No es escapar:</strong> Es encontrarse.</span>
                                </li>
                                <li className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-deep-charcoal border border-neon-lime/30 flex items-center justify-center text-neon-lime shrink-0">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <span className="text-xl"><strong className="text-white">Logística 0% estrés:</strong> Nosotros planeamos, tú solo respiras.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="relative h-[600px] rounded-2xl overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" />
                        <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal/80 to-transparent" />
                        <div className="absolute bottom-10 left-10 right-10 p-6 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
                            <p className="text-neon-lime font-mono text-sm mb-2">TESTIMONIO</p>
                            <p className="italic text-gray-200">"Llegué buscando un descanso y regresé con una nueva visión de mi vida. Fue más que un viaje."</p>
                            <div className="flex items-center justify-end gap-3 mt-4">
                                <div>
                                    <p className="text-white font-bold leading-tight">Carlos M.</p>
                                    <p className="text-gray-400 text-xs">CEO & Founder</p>
                                </div>
                                <img
                                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
                                    alt="Carlos M."
                                    className="w-12 h-12 rounded-full border-2 border-neon-lime/50 object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default GrowProblemSolution;
