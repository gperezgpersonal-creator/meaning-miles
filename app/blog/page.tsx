import React from 'react';
import Link from 'next/link';
import { blogPosts } from '@/components/blog/blogData';
import Footer from '@/components/layout/Footer';

const BlogPage = () => {
    return (
        <main className="min-h-screen bg-black text-white selection:bg-neon-lime selection:text-black">
            {/* Minimal Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <Link href="/" className="text-sm font-bold tracking-[0.2em] hover:text-neon-lime transition-colors uppercase">
                        Meaning Miles
                    </Link>
                    <Link href="/" className="text-xs uppercase tracking-widest text-gray-400 hover:text-white transition-colors">
                        Volver al Home
                    </Link>
                </div>
            </header>

            {/* Editorial Hero */}
            <section className="pt-32 pb-24 border-b border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-lime/5 rounded-full blur-[128px] pointer-events-none" />
                <div className="container mx-auto px-4 relative z-10">
                    <span className="block text-neon-lime text-xs font-bold tracking-[0.3em] uppercase mb-6 pl-1">
                        El Diario
                    </span>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white mb-8 leading-[0.9]">
                        HISTORIAS<br />
                        <span className="italic font-serif font-light text-gray-400">QUE TRANSFORMAN</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-xl font-light leading-relaxed border-l border-neon-lime pl-6 ml-2">
                        Explora la intersección entre viajes, cultura y crecimiento personal. Una colección de experiencias curadas para el viajero moderno.
                    </p>
                </div>
            </section>

            {/* Featured Post (First Item) */}
            <section className="py-16 md:py-24 border-b border-white/10">
                <div className="container mx-auto px-4">
                    {blogPosts.slice(0, 1).map((post) => (
                        <Link href={`/blog/${post.id}`} key={post.id} className="group block">
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div className="aspect-[4/3] overflow-hidden rounded-none relative">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                                        style={{ backgroundImage: `url(${post.image})` }}
                                    />
                                </div>
                                <div>
                                    <span className="text-neon-lime text-xs font-bold tracking-widest uppercase mb-4 block">
                                        Destacado • {post.category}
                                    </span>
                                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white group-hover:text-gray-300 transition-colors leading-tight">
                                        {post.title}
                                    </h2>
                                    <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                        {post.excerpt}
                                    </p>
                                    <span className="inline-block border-b border-white pb-1 text-sm font-bold uppercase tracking-widest group-hover:border-neon-lime transition-colors">
                                        Leer Historia
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Editorial Grid */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
                        {blogPosts.slice(1).map((post) => (
                            <Link href={`/blog/${post.id}`} key={post.id} className="group block">
                                <article className="flex flex-col h-full">
                                    <div className="aspect-[3/4] overflow-hidden rounded-none mb-8 relative grayscale group-hover:grayscale-0 transition-all duration-500">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                            style={{ backgroundImage: `url(${post.image})` }}
                                        />
                                        <div className="absolute top-0 right-0 bg-white text-black px-3 py-1 text-xs font-bold uppercase tracking-widest">
                                            {post.category}
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <div className="text-gray-500 text-xs font-mono mb-4 flex items-center gap-2">
                                            <span>{post.date}</span>
                                            <span className="w-8 h-[1px] bg-gray-700"></span>
                                        </div>
                                        <h2 className="text-3xl font-bold mb-4 text-white group-hover:text-neon-lime transition-colors leading-none uppercase">
                                            {post.title}
                                        </h2>
                                        <p className="text-gray-400 text-sm leading-relaxed mb-6 font-mono">
                                            {post.excerpt}
                                        </p>
                                    </div>

                                    <div>
                                        <span className="text-white text-xs font-bold uppercase tracking-[0.2em] group-hover:text-neon-lime transition-colors">
                                            Leer Más &rarr;
                                        </span>
                                    </div>
                                </article>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default BlogPage;
