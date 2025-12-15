import React from 'react';

interface ManifestoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const ManifestoModal: React.FC<ManifestoModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/90 backdrop-blur-sm transition-opacity duration-300"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative bg-[#0a0a0a] border border-white/10 rounded-2xl max-w-2xl w-full p-8 md:p-12 shadow-2xl overflow-hidden">
                {/* Decorative Glows */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-neon-lime/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-magenta/10 rounded-full blur-[100px] pointer-events-none" />

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Text Content */}
                <div className="relative z-10 text-center">
                    <h2 className="text-neon-lime text-sm font-bold tracking-[0.3em] uppercase mb-8">
                        Manifiesto
                    </h2>

                    <div className="space-y-6">
                        <p className="text-2xl md:text-4xl font-light text-white leading-tight">
                            "No viajamos para escapar de la vida, viajamos para que la vida no se nos escape."
                        </p>

                        <div className="w-16 h-1 bg-gradient-to-r from-neon-lime to-neon-magenta mx-auto my-8" />

                        <p className="text-lg text-gray-300 font-light leading-relaxed">
                            Cada viaje es un capítulo, cada destino un maestro. No somos turistas, somos exploradores de significados.
                        </p>

                        <p className="text-lg text-gray-300 font-light leading-relaxed">
                            En <span className="text-white font-medium">Meaning Miles</span>, creemos que el verdadero lujo no es el hotel de cinco estrellas, es la conexión de cinco sentidos.
                        </p>

                        <p className="text-xl md:text-2xl font-serif italic text-white mt-8">
                            Viaja con intención. Haz que cada milla cuente.
                        </p>
                    </div>

                    <div className="mt-12">
                        <button
                            onClick={onClose}
                            className="bg-zinc-900 border border-white/20 hover:border-neon-lime text-white px-8 py-3 rounded-full transition-all duration-300 text-sm tracking-widest uppercase"
                        >
                            Unirse al viaje
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManifestoModal;
