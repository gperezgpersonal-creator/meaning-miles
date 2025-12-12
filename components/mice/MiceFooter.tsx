import React from 'react';

const MiceFooter = () => {
    return (
        <footer className="bg-gradient-to-b from-[#1a0b2e] to-black py-24 relative overflow-hidden">
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-laser-blue/5 blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-white mb-6">
                        Hablemos de tu próximo gran evento.
                    </h2>
                    <p className="text-xl text-gray-300 font-light mb-12">
                        Cuéntanos tu visión, nosotros ponemos el mapa.
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-gray-400">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-laser-blue">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-wider font-bold">Llamada Estratégica</p>
                                <p className="text-white">+1 (555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-gray-400">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-laser-blue">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-wider font-bold">Email Corporativo</p>
                                <p className="text-white">mice@meaningmiles.com</p>
                            </div>
                        </div>
                        <div className="pt-8">
                            <button className="text-sm text-gray-500 hover:text-white transition-colors flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                                Descargar Corporate Deck (PDF)
                            </button>
                        </div>
                    </div>
                </div>

                <div className="bg-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/10">
                    <form className="space-y-6">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-bold">Empresa</label>
                            <input type="text" className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-laser-blue transition-colors" placeholder="Nombre de tu organización" />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-bold">Tipo de Evento</label>
                                <select className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-laser-blue transition-colors appearance-none">
                                    <option>Incentivo</option>
                                    <option>Convención</option>
                                    <option>Retiro Ejecutivo</option>
                                    <option>Team Building</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2 font-bold">Personas</label>
                                <select className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-laser-blue transition-colors appearance-none">
                                    <option>10 - 50</option>
                                    <option>50 - 100</option>
                                    <option>100 - 500</option>
                                    <option>500+</option>
                                </select>
                            </div>
                        </div>
                        <button className="w-full bg-laser-blue text-black font-bold uppercase tracking-widest py-4 rounded-lg hover:bg-white transition-colors shadow-lg shadow-laser-blue/20">
                            Solicitar Propuesta
                        </button>
                    </form>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-24 pt-8 border-t border-white/5 text-center">
                <p className="text-gray-600 text-sm">© 2024 Meaning Miles | Corporate Division</p>
            </div>
        </footer>
    );
};

export default MiceFooter;
