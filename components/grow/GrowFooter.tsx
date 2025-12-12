import React from 'react';

const GrowFooter = () => {
    return (
        <footer className="relative bg-black py-32 overflow-hidden flex items-center justify-center">
            {/* Starry Background */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519681393798-3828fb4090bb?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

            <div className="relative z-10 container mx-auto px-4 text-center">
                <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                    Tu mejor versión te está esperando.
                </h2>
                <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto font-light">
                    No dejes pasar otro año sintiéndote igual. El momento es ahora.
                </p>
                <button className="px-10 py-5 bg-neon-lime text-black font-bold text-lg rounded-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(204,255,0,0.4)]">
                    HABLAR CON UN ASESOR &rarr;
                </button>
            </div>
        </footer>
    );
};

export default GrowFooter;
