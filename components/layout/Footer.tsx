import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-24 pb-12 border-t border-white/10">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24">
                    <div className="max-w-2xl mb-12 md:mb-0">
                        <h2 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                            ¿Listo para tu próxima historia?
                            <span className="block text-gray-400">No dejes que te la cuenten.</span>
                        </h2>
                    </div>

                    <div className="w-full md:w-auto">
                        <p className="mb-4 text-sm font-bold tracking-widest uppercase text-gray-500">Suscríbete para recibir inspiración</p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Tu correo aquí"
                                className="bg-white/5 border border-white/20 p-4 rounded-none focus:outline-none focus:border-neon-lime w-full md:w-80 transition-colors"
                            />
                            <button className="bg-white text-black font-bold px-8 py-4 hover:bg-neon-lime transition-colors duration-300 uppercase tracking-wider">
                                Enviar
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-12">
                    <div>
                        <h3 className="font-bold text-lg mb-6">Meaning Miles</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Manifesto</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Verticals</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Why Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6">Oficinas</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li>Miami, FL</li>
                            <li>CDMX, México</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6">Social</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Instagram</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">TikTok</a></li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Facebook</a></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-bold text-lg mb-6">Otros</h3>
                        <ul className="space-y-4 text-gray-400">
                            <li>
                                <a href="#" className="hover:text-neon-lime transition-colors">
                                    Learn & Travel
                                    <span className="block text-xs text-gray-600 mt-1">Para estudiantes y universidades</span>
                                </a>
                            </li>
                            <li><a href="#" className="hover:text-neon-lime transition-colors">Aviso de Privacidad</a></li>
                        </ul>
                    </div>
                </div>

                <div className="mt-24 text-center md:text-left text-gray-600 text-sm">
                    &copy; {new Date().getFullYear()} Meaning Miles. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
