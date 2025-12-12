import React from 'react';

const MiceSocialProof = () => {
    return (
        <section className="bg-black py-24 border-t border-white/5">
            <div className="container mx-auto px-4 text-center">
                <p className="text-gray-500 text-sm font-bold uppercase tracking-[0.2em] mb-12">Empresas que viajan con Meaning</p>

                {/* Logo Carousel Placeholder */}
                <div className="flex justify-center items-center gap-12 md:gap-24 flex-wrap opacity-50 mb-20 grayscale">
                    {/* Mock Logos */}
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="h-10 w-32 bg-white/20 rounded-md animate-pulse" />
                    ))}
                </div>

                <div className="max-w-4xl mx-auto">
                    <svg className="w-16 h-16 text-laser-blue mx-auto mb-6 opacity-50" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21L14.017 18C14.017 16.8954 13.1216 16 12.0171 16H9.01712V15H14.0171V2H3.01712V21H14.017ZM21.0171 21V15H22.0171V13H16.0171V21H21.0171Z" /></svg>
                    <blockquote className="text-2xl md:text-4xl text-white font-light leading-relaxed mb-6">
                        "El nivel de detalle fue impresionante. Lograron que 200 personas se movieran coordinadas y felices. <span className="text-laser-blue">Definitivamente elevó la moral de la empresa.</span>"
                    </blockquote>
                    <cite className="text-gray-400 not-italic font-medium text-lg">
                        — Sarah J., Marketing Director, Global Tech Company
                    </cite>
                </div>
            </div>
        </section>
    );
};

export default MiceSocialProof;
