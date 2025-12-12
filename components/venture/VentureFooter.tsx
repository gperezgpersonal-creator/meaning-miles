import React from 'react';

const VentureFooter = () => {
    return (
        <footer className="bg-gradient-to-br from-solar-orange to-red-500 py-24 text-white relative overflow-hidden">
            {/* Background decorative circles */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-yellow-400/20 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10 text-center">
                <div className="max-w-3xl mx-auto">
                    <div className="w-24 h-24 mx-auto bg-white rounded-full p-2 mb-8 shadow-xl">
                        {/* Team Avatar Placeholder */}
                        <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden relative">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop')] bg-cover bg-center" />
                        </div>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black mb-6 leading-tight">
                        Tu próximo recuerdo favorito empieza con un "Hola".
                    </h2>
                    <p className="text-xl md:text-2xl font-medium mb-12 opacity-90">
                        Cuéntanos tu idea, tu presupuesto y tus sueños. Nosotros hacemos el resto.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-6">
                        <button className="bg-white text-solar-orange font-bold text-lg px-8 py-4 rounded-full shadow-xl hover:scale-105 transition-transform flex items-center gap-3">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.506-.669-.516-.173-.009-.371-.009-.57-.009-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" /></svg>
                            Chatear con un Asesor
                        </button>
                        <button className="bg-transparent border-2 border-white text-white font-bold text-lg px-8 py-4 rounded-full hover:bg-white/10 transition-colors">
                            Agendar Videollamada
                        </button>
                    </div>

                    <p className="mt-16 text-sm opacity-70 font-medium">© 2024 Meaning Miles | Venture Division</p>
                </div>
            </div>
        </footer>
    );
};

export default VentureFooter;
