import React from "react";
import { Metadata } from "next";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import NextImage from "next/image";
import { POSTS } from "@/lib/blog";
import { pageMeta } from "@/lib/metadata";
import { BreadcrumbSchema } from "@/components/BreadcrumbSchema";

export const metadata: Metadata = pageMeta(
  "blog",
  "Industrial & Logistics Insights",
  "Expert analysis on the Saudi industrial, logistics, and investment landscape. Stay updated on fleet leasing, MISA regulations, and Vision 2030 industrial trends."
);

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbSchema items={[{ name: "Blog", item: "blog" }]} />

      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <BookOpen size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-bold text-gold tracking-[0.25em] text-[10px] md:text-xs uppercase mb-4">Insights</p>
          <h1 className="font-display font-black text-3xl md:text-5xl lg:text-6xl leading-[1.1] mb-8 uppercase tracking-tight md:tracking-tighter">
            Industry & <br />
            <span className="text-gold-gradient">Market Intelligence</span>
          </h1>
          <p className="text-foreground/60 text-lg md:text-xl leading-relaxed">
            Expert analysis on the Saudi industrial, logistics, and investment landscape.
          </p>
        </div>
      </section>

      <section className="px-6 pb-20 md:pb-40">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {POSTS.map((post, i) => (
            <div key={i} className="glass-surface rounded-none overflow-hidden border border-gold/10 flex flex-col group hover:border-gold/35 transition-all shadow-[0_15px_40px_-10px_rgba(0,0,0,0.7)] hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(223,186,115,0.06)] duration-500">
              <div className="h-64 overflow-hidden relative z-0">
                <NextImage 
                  src={post.image} 
                  alt={post.title} 
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gold">{post.category}</span>
                  <div className="flex items-center gap-2 text-foreground/30 text-[10px] font-bold uppercase tracking-widest">
                    <Calendar size={12} /> {post.date}
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl mb-4 group-hover:text-gold transition-colors leading-tight">{post.title}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed mb-8 flex-grow font-light">{post.excerpt}</p>
                <a href={`/blog/${post.slug}/`} className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white hover:text-gold transition-colors">
                  Read Article <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Subscription Placeholder */}
      <section className="py-20 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display font-black text-2xl mb-4">Subscribe to Namrah Insights</h2>
          <p className="text-foreground/50 mb-10 text-sm">Monthly intelligence on the Saudi industrial and logistics market.</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Email address" 
              className="flex-grow bg-white/5 border border-white/10 rounded-none px-4 py-3 outline-none focus:border-gold transition-all text-sm"
            />
            <button className="btn-premium-solid px-6 py-3 rounded-none font-bold text-xs uppercase tracking-widest cursor-pointer">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
