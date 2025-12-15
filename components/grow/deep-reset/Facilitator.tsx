import React from 'react';

const Facilitator = () => {
    return (
        <section className="bg-white text-black py-24">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <div className="order-2 md:order-1 relative aspect-[3/4] md:aspect-square">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center grayscale rounded-lg" />
                        <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-black rounded-lg -z-10" />
                    </div>

                    {/* Text */}
                    <div className="order-1 md:order-2">
                        <p className="text-gray-500 font-bold tracking-[0.2em] uppercase mb-4 text-sm">TU GUÍA</p>
                        <h2 className="text-4xl md:text-5xl font-black mb-8">Dr. Alejandro V.</h2>
                        <p className="text-xl font-medium mb-6">
                            Experto en Alto Rendimiento y Neurociencia Aplicada.
                        </p>
                        <blockquote className="text-2xl font-serif italic text-gray-800 leading-relaxed mb-8 border-l-4 border-black pl-6">
                            "He entrenado a CEOs de Fortune 500 y atletas olímpicos. La Patagonia hace el 50% del trabajo; yo te doy las herramientas para el otro 50%."
                        </blockquote>
                        <div className="flex gap-4">
                            {/* Socials / Creds placeholders */}
                            <div className="bg-gray-100 px-4 py-2 rounded text-sm font-bold">PhD Neurobiology</div>
                            <div className="bg-gray-100 px-4 py-2 rounded text-sm font-bold">Ex-Olympic Coach</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Facilitator;
