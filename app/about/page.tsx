import React from 'react';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';

const AboutPage = () => {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-neon-lime selection:text-black">
            {/* Header */}
            <section className="pt-32 pb-16 border-b border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-neon-magenta/5 rounded-full blur-[128px] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <Link href="/" className="text-gray-400 hover:text-white mb-8 inline-block transition-colors">
                        ← Volver al inicio
                    </Link>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        ¿Por qué nosotros?
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl font-light">
                        No somos una agencia de viajes. Somos arquitectos de momentos.
                    </p>
                </div>
            </section>

            {/* Story Section */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="w-full md:w-1/2">
                            <div className="aspect-[4/5] bg-gray-800 rounded-2xl overflow-hidden relative">
                                <div
                                    className="absolute inset-0 bg-cover bg-center"
                                    style={{ backgroundImage: `url(https://images.unsplash.com/photo-1526772662003-753f2e9c9169?q=80&w=2574&auto=format&fit=crop)` }}
                                />
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 space-y-8">
                            <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                                <span className="text-neon-lime">MEANING</span> MILES.
                            </h2>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                Nació de una frustración. Viajábamos mucho, pero sentíamos poco. Los itinerarios turísticos nos llevaban de un monumento a otro sin pausa, sin conexión, sin alma.
                            </p>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                Decidimos cambiar las reglas. Creemos que un viaje no se mide en kilómetros, se mide en latidos. En ese instante en que se apagan las luces del estadio, en la primera bocanada de aire puro en la montaña, en la risa compartida con tu equipo después de un logro.
                            </p>
                            <div className="border-l-4 border-neon-magenta pl-6 py-2">
                                <p className="text-white text-xl font-medium italic">
                                    "La vida es demasiado corta para viajes olvidables."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-24 bg-zinc-900">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">Nuestros Pilares</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="p-8 border border-white/10 rounded-2xl hover:border-neon-lime transition-colors">
                            <h3 className="text-xl font-bold mb-4 text-neon-lime">Curaduría Obsesiva</h3>
                            <p className="text-gray-400">No te enviamos a donde van todos. Te llevamos a donde suceden las cosas.</p>
                        </div>
                        <div className="p-8 border border-white/10 rounded-2xl hover:border-neon-magenta transition-colors">
                            <h3 className="text-xl font-bold mb-4 text-neon-magenta">Acceso Total</h3>
                            <p className="text-gray-400">Desde pases backstage hasta suites privadas. Abrimos puertas que otros ni siquiera ven.</p>
                        </div>
                        <div className="p-8 border border-white/10 rounded-2xl hover:border-neon-orange transition-colors">
                            <h3 className="text-xl font-bold mb-4 text-neon-orange">Propósito</h3>
                            <p className="text-gray-400">Cada viaje debe transformarte. Si regresas igual que como te fuiste, fallamos.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 text-center">
                <div className="container mx-auto px-4">
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">
                        Únete a la nueva forma de viajar.
                    </h2>
                    <Link href="/contact">
                        <button className="bg-white text-black font-bold uppercase py-4 px-12 hover:bg-neon-lime transition-colors tracking-widest text-lg rounded-full">
                            Comienza tu viaje
                        </button>
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default AboutPage;
