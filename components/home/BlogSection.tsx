import Link from 'next/link';
import React from 'react';
import { blogPosts } from '../blog/blogData';

const BlogSection = () => {
    return (
        <section className="py-24 bg-zinc-900 border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h2 className="text-neon-lime text-sm font-bold tracking-[0.2em] uppercase mb-4">
                            Inspiración
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-bold text-white">
                            Historias que inspiran
                        </h3>
                    </div>
                    <Link href="/blog">
                        <span className="hidden md:inline-block text-white border-b border-neon-lime pb-1 hover:text-neon-lime transition-colors cursor-pointer mt-8 md:mt-0">
                            Ver todas las historias
                        </span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {blogPosts.map((post) => (
                        <Link href={`/blog/${post.id}`} key={post.id} className="group cursor-pointer">
                            <div className="bg-black border border-white/10 rounded-xl overflow-hidden hover:border-neon-lime/50 transition-colors duration-300">
                                {/* Image */}
                                <div className="aspect-[16/10] overflow-hidden relative">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                        style={{ backgroundImage: `url(${post.image})` }}
                                    />
                                    <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded text-xs font-bold text-white border border-white/10">
                                        {post.category}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-8">
                                    <span className="text-gray-500 text-xs font-mono mb-3 block">{post.date}</span>
                                    <h4 className="text-xl font-bold text-white mb-3 group-hover:text-neon-lime transition-colors">
                                        {post.title}
                                    </h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">
                                        {post.excerpt}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/blog">
                        <button className="bg-white text-black font-bold px-8 py-3 rounded hover:bg-neon-lime transition-colors">
                            Ver todo el blog
                        </button>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
