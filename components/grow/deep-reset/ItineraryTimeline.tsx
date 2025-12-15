import React from 'react';

const days = [
    {
        day: "DÍA 1",
        title: "LA RENDICIÓN",
        details: [
            "Llegada a Punta Arenas y traslado privado.",
            "18:00: 'Off the Grid Ceremony'. Entrega de dispositivos.",
            "Cena de bienvenida: Conociendo a tu tribu."
        ]
    },
    {
        day: "DÍA 2",
        title: "DETOX DE DOPAMINA",
        details: [
            "Amanecer: Respiración Wim Hof frente al lago.",
            "Workshop 1: 'Neurobiología del Enfoque'.",
            "Tarde libre: Kayak silencioso entre témpanos."
        ]
    },
    {
        day: "DÍA 3",
        title: "RESILIENCIA (EL RETO)",
        details: [
            "Trekking Base Torres (8 horas).",
            "El objetivo no es llegar rápido, es llegar presente.",
            "Noche: Fogata y journaling guiado."
        ]
    },
    {
        day: "DÍA 4",
        title: "VISIÓN Y CLARIDAD",
        details: [
            "Mañana de silencio noble (nadie habla hasta 12:00).",
            "Workshop 2: 'Diseño de Vida Consciente'.",
            "Cena de despedida: Cordero patagónico."
        ]
    },
    {
        day: "DÍA 5",
        title: "INTEGRACIÓN",
        details: [
            "Sesión de cierre: 'Cómo volver a la Matrix'.",
            "Devolución de dispositivos.",
            "Traslado al aeropuerto."
        ]
    }
];

const ItineraryTimeline = () => {
    return (
        <section className="bg-black py-32 relative overflow-hidden">
            {/* Background Gradient Blob */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-neon-lime/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-4 max-w-5xl relative z-10">
                <div className="text-center mb-20">
                    <p className="text-neon-lime font-bold tracking-[0.2em] uppercase mb-4 text-sm">EL VIAJE DEL HÉROE</p>
                    <h2 className="text-4xl md:text-5xl font-black text-white">Programa de Inmersión</h2>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-700 to-transparent" />

                    <div className="space-y-12">
                        {days.map((day, idx) => (
                            <div key={idx} className={`flex flex-col md:flex-row gap-8 md:gap-0 items-start md:items-center relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                {/* Content Side */}
                                <div className="flex-1 w-full pl-12 md:pl-0 md:w-1/2 group">
                                    <div className={`p-8 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/5 hover:border-neon-lime/50 transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,0,0,0.5)] transform hover:-translate-y-1 ${idx % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="text-neon-lime font-mono text-xs tracking-widest uppercase border border-neon-lime/30 px-2 py-1 rounded bg-neon-lime/5">{day.day}</h3>
                                        </div>
                                        <h4 className="text-2xl font-bold text-white mb-4">{day.title}</h4>
                                        <ul className="space-y-3">
                                            {day.details.map((detail, dIdx) => (
                                                <li key={dIdx} className="text-gray-400 text-sm flex items-start gap-3">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-neon-lime mt-1.5 flex-shrink-0 shadow-[0_0_5px_rgba(204,255,0,0.8)]" />
                                                    {detail}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Center Dot */}
                                <div className="absolute left-0 md:left-1/2 -translate-x-[5px] md:-translate-x-1/2 w-3 h-3 rounded-full bg-black border-2 border-gray-500 group-hover:border-neon-lime transition-colors z-20" />

                                {/* Empty Side for Balance */}
                                <div className="flex-1 hidden md:block" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ItineraryTimeline;
