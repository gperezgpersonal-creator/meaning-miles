import React from 'react';

const testimonials = [
    {
        image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1770&q=80', // Concert Crowd Interactive
        quote: "Nunca pensé que ver a mi banda favorita fuera tan fácil. Epic Miles se encargó de todo.",
        author: "Javier, CDMX",
        category: "EPIC"
    },
    {
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?q=80&w=2070&auto=format&fit=crop', // Yoga/Retreat
        quote: "Regresé de mi retiro siendo otra persona. Gracias Grow Miles.",
        author: "Sofía, Miami",
        category: "GROW"
    },
    {
        image: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=2070&auto=format&fit=crop', // Travel group
        quote: "El mejor viaje de incentivos que hemos tenido. Logística impecable.",
        author: "Ricardo, CEO StartUp",
        category: "MICE"
    }
];

const SocialProof = () => {
    return (
        <section className="py-24 bg-black relative">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-white">
                    NO DEJES QUE TE LA CUENTEN
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((item, index) => (
                        <div key={index} className="group relative aspect-[3/4] overflow-hidden rounded-xl">
                            {/* Background Image */}
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{ backgroundImage: `url(${item.image})` }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/90" />
                            </div>

                            {/* Tag */}
                            <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                                <span className="text-xs font-bold text-white tracking-widest">{item.category}</span>
                            </div>

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <div className="mb-4 text-neon-lime">
                                    ⭐⭐⭐⭐⭐
                                </div>
                                <p className="text-xl md:text-2xl font-bold text-white mb-4 leading-tight">
                                    "{item.quote}"
                                </p>
                                <p className="text-gray-400 font-medium">
                                    — {item.author}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SocialProof;
