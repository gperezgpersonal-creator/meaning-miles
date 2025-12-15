import React from 'react';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const ContactPage = () => {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-neon-lime selection:text-black">
            {/* Header */}
            <section className="pt-32 pb-16 border-b border-white/10">
                <div className="container mx-auto px-4">
                    <Link href="/" className="text-gray-400 hover:text-white mb-8 inline-block transition-colors">
                        ← Volver al inicio
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Hablemos
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl">
                        ¿Listo para vivir una experiencia Meaning Miles? Cuéntanos qué buscas y diseñaremos el viaje perfecto para ti.
                    </p>
                </div>
            </section>

            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                        {/* Contact Info */}
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-neon-lime font-bold uppercase tracking-widest mb-6">Oficinas</h3>
                                <div className="space-y-8">
                                    <div>
                                        <h4 className="text-2xl font-bold text-white mb-2">Miami, FL</h4>
                                        <p className="text-gray-400 leading-relaxed">
                                            848 Brickell Ave<br />
                                            Miami, Florida, 33131<br />
                                            USA
                                        </p>
                                    </div>
                                    <div>
                                        <h4 className="text-2xl font-bold text-white mb-2">Ciudad de México</h4>
                                        <p className="text-gray-400 leading-relaxed">
                                            Newton 186, Polanco<br />
                                            Miguel Hidalgo, 52937<br />
                                            México
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-neon-lime font-bold uppercase tracking-widest mb-6">Contacto Directo</h3>
                                <ul className="space-y-4">
                                    <li>
                                        <a href="mailto:hello@meaningmiles.com" className="text-2xl md:text-3xl font-bold text-white hover:text-neon-lime transition-colors">
                                            hello@meaningmiles.com
                                        </a>
                                    </li>
                                    <li>
                                        <a href="tel:+13050000000" className="text-xl text-gray-400 hover:text-white transition-colors">
                                            +1 (305) 000-0000
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-neon-lime font-bold uppercase tracking-widest mb-6">Social</h3>
                                <ul className="flex gap-6">
                                    <li><a href="#" className="text-white hover:text-neon-lime transition-colors">Instagram</a></li>
                                    <li><a href="#" className="text-white hover:text-neon-lime transition-colors">LinkedIn</a></li>
                                    <li><a href="#" className="text-white hover:text-neon-lime transition-colors">TikTok</a></li>
                                </ul>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="bg-zinc-900/50 p-8 md:p-12 rounded-2xl border border-white/5">
                            <h3 className="text-2xl font-bold mb-8">Envíanos un mensaje</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase text-gray-400">Nombre</label>
                                        <input type="text" className="w-full bg-black border border-white/10 rounded px-4 py-3 focus:border-neon-lime outline-none transition-colors text-white" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold uppercase text-gray-400">Apellido</label>
                                        <input type="text" className="w-full bg-black border border-white/10 rounded px-4 py-3 focus:border-neon-lime outline-none transition-colors text-white" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase text-gray-400">Email</label>
                                    <input type="email" className="w-full bg-black border border-white/10 rounded px-4 py-3 focus:border-neon-lime outline-none transition-colors text-white" />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase text-gray-400">Interés</label>
                                    <select className="w-full bg-black border border-white/10 rounded px-4 py-3 focus:border-neon-lime outline-none transition-colors text-white">
                                        <option>Epic Miles (Deportes & Conciertos)</option>
                                        <option>Grow Miles (Wellness & Retiros)</option>
                                        <option>Mice Miles (Corporativo)</option>
                                        <option>Venture Miles (Viajes a medida)</option>
                                        <option>Otro</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold uppercase text-gray-400">Mensaje</label>
                                    <textarea rows={4} className="w-full bg-black border border-white/10 rounded px-4 py-3 focus:border-neon-lime outline-none transition-colors text-white"></textarea>
                                </div>

                                <button type="button" className="w-full bg-white text-black font-bold uppercase py-4 hover:bg-neon-lime transition-colors tracking-widest">
                                    Enviar Mensaje
                                </button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default ContactPage;
