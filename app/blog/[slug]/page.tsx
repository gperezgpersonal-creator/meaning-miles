import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/components/blog/blogData';
import Footer from '@/components/layout/Footer';

// This is required for static site generation with dynamic routes in Next.js App Router
export function generateStaticParams() {
    return blogPosts.map((post) => ({
        slug: post.id,
    }));
}

interface BlogPostProps {
    params: Promise<{ slug: string }>;
}

const BlogPost = async ({ params }: BlogPostProps) => {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.id === slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#050505] text-white selection:bg-neon-lime selection:text-black font-sans">
            {/* Sticky Nav */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur border-b border-white/5 px-4 py-4 flex justify-between items-center">
                <Link href="/blog" className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                    Meaning Miles Journal
                </Link>
                <div className="text-sm font-bold text-white hidden md:block opacity-50">{post.title}</div>
                <Link href="/" className="text-xs font-bold uppercase tracking-widest text-white border border-white/20 px-4 py-2 rounded-full hover:bg-white hover:text-black transition-colors">
                    Volver al sitio
                </Link>
            </nav>

            {/* Immersive Hero */}
            <div className="relative h-[85vh] w-full mt-0">
                <div
                    className="absolute inset-0 bg-cover bg-center fixed"
                    style={{ backgroundImage: `url(${post.image})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-[#050505]" />
                </div>

                <div className="absolute bottom-0 left-0 w-full pb-24 pt-32 bg-gradient-to-t from-[#050505] to-transparent">
                    <div className="container mx-auto px-4 max-w-4xl">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="bg-neon-lime text-black font-bold px-3 py-1 text-xs uppercase tracking-widest">
                                {post.category}
                            </span>
                            <span className="text-gray-300 font-mono text-sm">
                                {post.date}
                            </span>
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-[0.9] text-white tracking-tight">
                            {post.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed max-w-2xl border-l-2 border-neon-lime pl-6">
                            {post.excerpt}
                        </p>
                    </div>
                </div>
            </div>

            {/* Content using Prose */}
            <article className="py-16 md:py-24 relative z-10 bg-[#050505]">
                <div className="container mx-auto px-4">
                    <div
                        className="prose prose-lg md:prose-xl prose-invert mx-auto 
                        prose-headings:font-bold prose-headings:text-white prose-headings:tracking-tight
                        prose-p:text-gray-300 prose-p:leading-relaxed prose-p:font-light
                        prose-a:text-neon-lime prose-a:no-underline hover:prose-a:underline
                        prose-strong:text-white prose-strong:font-bold
                        prose-ul:list-disc prose-ul:pl-0 prose-li:text-gray-300 prose-li:pl-2
                        prose-blockquote:border-l-4 prose-blockquote:border-neon-lime prose-blockquote:pl-6 prose-blockquote:italic prose-blockquote:text-white/80"
                        dangerouslySetInnerHTML={{ __html: post.content || '' }}
                    />

                    {/* Author Signature / Footer of Article */}
                    <div className="max-w-prose mx-auto mt-24 pt-12 border-t border-white/10 flex items-center justify-between">
                        <div>
                            <p className="text-gray-400 text-sm uppercase tracking-widest mb-1">Escrito por</p>
                            <p className="text-white font-bold text-lg">Equipo Editorial Meaning Miles</p>
                        </div>
                        <div className="flex gap-4">
                            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                            </button>
                            <button className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/20 transition-colors text-white">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                            </button>
                        </div>
                    </div>
                </div>
            </article>

            {/* Read Next Section (Simple implementation: showing other posts) */}
            <section className="py-16 border-t border-white/10 bg-zinc-900">
                <div className="container mx-auto px-4">
                    <h3 className="text-2xl font-bold mb-8 text-center uppercase tracking-widest text-gray-400">
                        Más historias
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {blogPosts.filter(p => p.id !== post.id).slice(0, 3).map((relatedPost) => (
                            <Link href={`/blog/${relatedPost.id}`} key={relatedPost.id} className="group block">
                                <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden mb-4 relative">
                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                                        style={{ backgroundImage: `url(${relatedPost.image})` }}
                                    />
                                </div>
                                <h4 className="font-bold text-lg group-hover:text-neon-lime transition-colors">
                                    {relatedPost.title}
                                </h4>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
};

export default BlogPost;
