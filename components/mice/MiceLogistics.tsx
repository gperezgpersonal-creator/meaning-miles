import React from 'react';

const MiceLogistics = () => {
    return (
        <section className="bg-white text-black py-24 relative overflow-hidden">
            {/* Decorative subtle grid */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/graphy-dark.png')] opacity-5" />

            <div className="container mx-auto px-4 text-center relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                    NOSOTROS CUIDAMOS LOS DETALLES.<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-blue-900">TÚ CUIDAS EL NEGOCIO.</span>
                </h2>

                <div className="mt-16 grid md:grid-cols-4 gap-8">
                    {[
                        {
                            title: "Gestión Presupuestal",
                            desc: "Transparencia total y optimización de recursos.",
                            icon: (
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                            )
                        },
                        {
                            title: "Branding Experience",
                            desc: "Personalizamos desde la app hasta el aeropuerto.",
                            icon: (
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>
                            )
                        },
                        {
                            title: "Respuesta Inmediata",
                            desc: "Project Manager dedicado 24/7 durante tu evento.",
                            icon: (
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            )
                        },
                        {
                            title: "Tecnología",
                            desc: "Registro digital, micrositios y métricas de satisfacción.",
                            icon: (
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            )
                        }
                    ].map((feature, idx) => (
                        <div key={idx} className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow border border-gray-100">
                            <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center text-blue-900 border border-blue-100 mb-6 shadow-sm">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-gray-600 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MiceLogistics;
