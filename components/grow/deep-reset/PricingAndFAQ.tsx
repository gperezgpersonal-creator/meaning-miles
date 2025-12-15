import React from 'react';

const PricingAndFAQ = () => {
    return (
        <section className="bg-[url('https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center relative py-32 text-white">
            <div className="absolute inset-0 bg-black/80" />

            <div className="container mx-auto px-4 relative z-10 max-w-4xl">
                {/* Pricing Card */}
                <div className="bg-[#111] border border-white/10 rounded-3xl p-8 md:p-12 text-center mb-24 shadow-2xl overflow-hidden relative">
                    {/* Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-neon-lime/10 blur-[100px] pointer-events-none" />

                    <h2 className="text-3xl font-bold mb-2">Inversión en ti mismo</h2>
                    <p className="text-gray-400 mb-8">El costo de no hacerlo es seguir igual.</p>

                    <div className="flex justify-center items-baseline gap-2 mb-2">
                        <span className="text-5xl md:text-7xl font-black text-white">$3,200</span>
                        <span className="text-xl text-gray-500 font-bold">USD</span>
                    </div>
                    <p className="text-sm text-neon-lime mb-12 font-medium">Aparta con $500 USD y liquida 30 días antes.</p>

                    <div className="grid md:grid-cols-2 gap-8 text-left mb-12 max-w-2xl mx-auto">
                        <div className="space-y-4">
                            {['5 Días / 4 Noches Lujo (Base doble)', 'All Inclusive Premium (Comidas/Bebidas)', 'Traslados Aeropuerto Privados'].map((item, i) => (
                                <div key={i} className="flex gap-3 text-sm text-gray-300">
                                    <span className="text-neon-lime">✅</span> {item}
                                </div>
                            ))}
                        </div>
                        <div className="space-y-4">
                            {['Talleres y Coaching Intensivo', 'Kit de Bienvenida Grow Miles', '❌ Vuelos (Te ayudamos a cotizar)'].map((item, i) => (
                                <div key={i} className="flex gap-3 text-sm text-gray-300">
                                    <span className="text-neon-lime">{item.startsWith('❌') ? '' : '✅'}</span> {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="w-full bg-neon-lime text-black font-black text-xl py-6 rounded-xl hover:bg-white transition-all shadow-[0_0_30px_rgba(204,255,0,0.4)] uppercase tracking-widest mb-6">
                        Solicitar mi lugar
                    </button>
                    <p className="text-xs text-gray-500">Garantía Grow: Si el viaje no transforma tu perspectiva, te regalamos una sesión de coaching post-viaje gratis.</p>
                </div>

                {/* FAQ */}
                <div className="max-w-2xl mx-auto space-y-6">
                    <h3 className="text-2xl font-bold text-center mb-8">Preguntas Frecuentes</h3>

                    <details className="bg-white/5 border border-white/5 rounded-xl group">
                        <summary className="flex justify-between items-center p-6 cursor-pointer font-bold text-lg list-none">
                            ¿De verdad me quitan el celular?
                            <span className="transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                            Sí. Damos un número de emergencia a tu familia/oficina para que puedan contactar al Lodge si es vital. Tú no los llamas, ellos te llaman a ti si el mundo se está acabando (casi nunca pasa).
                        </div>
                    </details>
                    <details className="bg-white/5 border border-white/5 rounded-xl group">
                        <summary className="flex justify-between items-center p-6 cursor-pointer font-bold text-lg list-none">
                            No tengo gran condición física, ¿puedo ir?
                            <span className="transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                            El trekking es exigente pero adaptable. Si no puedes hacerlo, tenemos un plan alternativo de contemplación y wellness en el Lodge.
                        </div>
                    </details>
                    <details className="bg-white/5 border border-white/5 rounded-xl group">
                        <summary className="flex justify-between items-center p-6 cursor-pointer font-bold text-lg list-none">
                            ¿Puedo facturar esto a mi empresa?
                            <span className="transition-transform group-open:rotate-180">▼</span>
                        </summary>
                        <div className="px-6 pb-6 text-gray-400 leading-relaxed">
                            Sí. Muchos clientes lo deducen como "Capacitación de Liderazgo" o "Coaching Ejecutivo". Te emitimos la factura correspondiente.
                        </div>
                    </details>
                </div>
            </div>
        </section>
    );
};

export default PricingAndFAQ;
