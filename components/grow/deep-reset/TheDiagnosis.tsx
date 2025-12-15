import React from 'react';

const TheDiagnosis = () => {
    return (
        <section className="bg-black py-32 px-4 flex items-center justify-center">
            <div className="max-w-4xl text-center">
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight animate-on-scroll">
                    Tu cerebro está saturado.<br />
                    <span className="text-gray-500">Lo sabemos.</span>
                </h2>

                <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed mb-12">
                    Te despiertas cansado. Revisas el celular antes de levantarte. Tu día es una reacción constante a urgencias de otros.
                    <span className="font-medium text-white"> Sientes que eres productivo, pero en el fondo sabes que solo estás ocupado.</span>
                </p>

                <div className="inline-block relative">
                    <p className="text-2xl md:text-3xl font-bold text-white mb-2">No necesitas otras vacaciones para tomar fotos.</p>
                    <p className="text-neon-lime text-xl uppercase tracking-widest font-bold">Necesitas un Deep Reset.</p>
                </div>
            </div>
        </section>
    );
};

export default TheDiagnosis;
