import React from "react";
import { Metadata } from "next";
import Script from "next/script";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import NextImage from "next/image";

export const metadata: Metadata = {
  title: "Industrial & Logistics Insights | Saudi Arabia | Namrah Trading",
  description: "Expert analysis on the Saudi industrial, logistics, and investment landscape. Stay updated on fleet leasing, MISA regulations, and Vision 2030 industrial trends.",
  alternates: {
    canonical: "https://namrahtradingllc.com/blog/",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://namrahtradingllc.com"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "https://namrahtradingllc.com/blog"
    }
  ]
};

const POSTS = [
  {
    title: "Leasing vs Buying Vehicles for Your Saudi Fleet — A Complete Cost Analysis",
    excerpt: "Breakdown of CAPEX vs OPEX models for corporate transport in KSA.",
    date: "May 15, 2024",
    category: "Fleet",
    image: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "leasing-vs-buying-vehicles-ksa"
  },
  {
    title: "MISA License Types Explained: Which One Do You Need in 2026",
    excerpt: "Navigating the latest foreign investment categories for business entry.",
    date: "May 12, 2024",
    category: "Investment",
    image: "https://images.pexels.com/photos/4427430/pexels-photo-4427430.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "misa-license-types-2026"
  },
  {
    title: "How to Set Up a Foreign-Owned Business in Saudi Arabia: 2026 Guide",
    excerpt: "Step-by-step roadmap for global entities establishing a presence in Riyadh.",
    date: "May 10, 2024",
    category: "Business",
    image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "foreign-business-setup-ksa-2026"
  },
  {
    title: "Vehicle Registration in Saudi Arabia: A Complete Guide for Corporate Fleets",
    excerpt: "Everything you need to know about ISTIMARA and fleet licensing.",
    date: "May 08, 2024",
    category: "Operations",
    image: "https://images.pexels.com/photos/1117452/pexels-photo-1117452.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "vehicle-registration-ksa-guide"
  },
  {
    title: "Last-Mile Delivery Fleets in Saudi Arabia: Choosing Between Bikes, Vans, and Cars",
    excerpt: "Optimizing urban distribution for the Kingdom's booming e-commerce sector.",
    date: "May 05, 2024",
    category: "Logistics",
    image: "https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "last-mile-delivery-fleets-ksa"
  },
  {
    title: "Buying an Existing Saudi Business: A Due Diligence Checklist",
    excerpt: "Critical assessment points for successful business acquisitions in the Gulf.",
    date: "May 02, 2024",
    category: "Investment",
    image: "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "saudi-business-due-diligence"
  },
  {
    title: "Foreign Property Ownership in Saudi Arabia: What Changed in 2025-2026",
    excerpt: "Analyzing the new REGA regulations for international real estate investors.",
    date: "April 28, 2024",
    category: "Real Estate",
    image: "https://images.pexels.com/photos/2044434/pexels-photo-2044434.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "foreign-property-ownership-regulations"
  },
  {
    title: "Construction Pickup Fleets for Saudi Mega-Projects: Specifications, Sourcing, Pricing",
    excerpt: "The ultimate guide to Hilux, Ranger, and Land Cruiser site vehicles.",
    date: "April 25, 2024",
    category: "Industrial",
    image: "https://images.pexels.com/photos/2199293/pexels-photo-2199293.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "construction-pickup-fleets-mega-projects"
  },
  {
    title: "Saudization (Nitaqat) for Foreign-Owned Businesses: Compliance Made Simple",
    excerpt: "How to maintain high Nitaqat levels while scaling your international team.",
    date: "April 22, 2024",
    category: "Compliance",
    image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "saudization-compliance-foreign-business"
  },
  {
    title: "The State of Saudi Construction in 2026: Project Pipeline and Equipment Demand",
    excerpt: "Forecasting machinery requirements for the next wave of Vision 2030 developments.",
    date: "April 18, 2024",
    category: "Industrial",
    image: "https://images.pexels.com/photos/224924/pexels-photo-224924.jpeg?auto=compress&cs=tinysrgb&w=800",
    slug: "saudi-construction-state-2026"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Script
        id="breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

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
              <div className="h-64 overflow-hidden relative z-0">
                <NextImage 
                  src={post.image} 
                  alt={post.title} 
                  fill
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
                <h3 className="font-display font-bold text-xl mb-4 group-hover:text-gold transition-colors">{post.title}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed mb-8 flex-grow">{post.excerpt}</p>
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
