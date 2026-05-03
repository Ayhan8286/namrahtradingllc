import React from "react";
import { Metadata } from "next";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industry Insights | Namrah Trading LLC",
  description: "Stay updated with the latest trends in Saudi Arabia's fleet, logistics, and industrial sectors.",
};

const POSTS = [
  {
    title: "Understanding the Saudi Anti-Concealment Law in 2024",
    excerpt: "A comprehensive guide for foreign investors on how to operate legally in the Kingdom through MISA-licensed frameworks.",
    date: "May 10, 2024",
    category: "Compliance",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Top 5 Heavy Machinery Trends for Saudi Vision 2030 Projects",
    excerpt: "Exploring the demand for specialized excavators and cranes in giga-projects like NEOM and the Red Sea.",
    date: "April 28, 2024",
    category: "Industrial",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Optimizing Fleet Operations in the Middle Eastern Climate",
    excerpt: "Technical advice on maintaining heavy trailers and pickups in extreme GCC heat and desert conditions.",
    date: "April 15, 2024",
    category: "Operations",
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="pt-20 md:pt-32 pb-16 md:pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <BookOpen size={48} className="text-gold mx-auto mb-6" />
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Insights</p>
          <h1 className="font-display font-extrabold text-4xl md:text-7xl mb-8 leading-tight">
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
            <div key={i} className="glass-surface rounded-3xl overflow-hidden border border-white/10 flex flex-col group hover:border-gold/30 transition-all">
              <div className="h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-[10px] font-black uppercase tracking-widest text-gold">{post.category}</span>
                  <div className="flex items-center gap-2 text-foreground/30 text-[10px] font-bold uppercase tracking-widest">
                    <Calendar size={12} /> {post.date}
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl mb-4 group-hover:text-gold transition-colors">{post.title}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed mb-8 flex-grow">{post.excerpt}</p>
                <a href="#" className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white hover:text-gold transition-colors">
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
              className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold transition-all text-sm"
            />
            <button className="bg-gold text-background px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-gold-light transition-all">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
