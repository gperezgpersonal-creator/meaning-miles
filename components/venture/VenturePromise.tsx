import React from 'react';

const VenturePromise = () => {
    return (
        <section className="bg-cream-white py-24">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <p className="text-solar-orange font-bold tracking-[0.2em] uppercase mb-4 text-sm">VENTURE MILES PROMISE</p>
                    <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 leading-tight">
                        Viajar es un placer.<br />
                        <span className="text-warm-ochre italic font-serif">Planear... a veces no tanto.</span>
                    </h2>
                    <p className="text-xl text-gray-600 font-light leading-relaxed">
                        Pasar horas comparando vuelos, leyendo reseñas dudosas y coordinando traslados puede arruinar la magia.
                        <span className="font-semibold text-gray-800"> En Venture Miles, somos tu filtro de calidad.</span>
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-12">
                    {[
                        {
                            title: "Curaduría Experta",
                            desc: "Solo recomendamos hoteles y tours que conocemos y confiamos. Nada de sorpresas desagradables al llegar.",
                            icon: (
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>
                            )
                        },
                        {
                            title: "Respaldo 24/7",
                            desc: "Si tu vuelo se cancela o necesitas un médico, estamos a una llamada de distancia. Un bot no hace eso.",
                            icon: (
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            )
                        },
                        {
                            title: "Trato Humano",
                            desc: "Hablas con personas reales que entienden tus gustos, no con algoritmos que solo quieren venderte lo más caro.",
                            icon: (
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            )
                        }
                    ].map((item, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100">
                            <div className="text-solar-orange mb-6 p-4 bg-orange-50 rounded-full">
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                            <p className="text-gray-600 leading-relaxed font-medium">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VenturePromise;
