"use client";

import React from "react";
import NextImage from "next/image";
import { MessageCircle, Layers } from "lucide-react";
import { clsx } from "clsx";
import { inventoryData } from "./inventory-data";

export const InventorySection = ({ 
  activeFilter, 
  setActiveFilter 
}: { 
  activeFilter: string, 
  setActiveFilter: (cat: string) => void 
}) => {
  const categories = ["All", "Bikes", "Cars", "SUVs", "Pickups", "Trailers", "Heavy Machinery"];

  const filteredItems = inventoryData.filter(item => 
    activeFilter === "All" || item.category === activeFilter
  );

  return (
    <section id="inventory" className="py-10 md:py-32 px-6 relative overflow-hidden">
      {/* Decorative Background Line */}
      <div 
        className="absolute top-0 right-0 w-[1px] h-[150%] bg-gradient-to-b from-transparent via-gold/10 to-transparent rotate-12 pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-20 gap-8">
          <div>
            <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Market coverage</p>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight tracking-tight md:tracking-tighter">
              Trading & Asset <br className="block md:hidden" /><span className="text-gold-gradient">Acquisition</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={clsx(
                  "inventory-filter-btn px-4 py-2 rounded-none text-xs font-bold transition-all cursor-pointer border border-white/10",
                  activeFilter === cat 
                    ? "bg-gold text-background border-gold" 
                    : "glass-surface text-foreground/60 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="inventory-item group glass-surface glass-glow rounded-none overflow-hidden flex flex-col transition-all duration-500 ease-out"
            >
              <div className="relative h-32 sm:h-48 md:h-64 overflow-hidden">
                <NextImage 
                  src={item.image} 
                  alt={item.name} 
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-gold text-background text-[8px] md:text-[10px] font-black uppercase tracking-widest px-2 py-0.5 md:px-3 md:py-1 rounded-none">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span className="glass-surface border-white/20 text-white text-[8px] md:text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 md:px-3 md:py-1 rounded-none">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-4 md:bottom-6 md:left-6">
                  <h3 className="font-display font-extrabold text-sm sm:text-xl md:text-2xl uppercase tracking-tight md:tracking-tighter">{item.name}</h3>
                </div>
              </div>
              <div className="p-3 md:p-8 flex flex-col flex-grow">
                <p className="text-foreground/50 text-[10px] md:text-sm leading-relaxed mb-4 md:mb-8 flex-grow hidden md:block">
                  {item.description}
                </p>
                <a 
                  href={`https://wa.me/966503022438?text=${encodeURIComponent(`Hello Namrah Trading, I am interested in the ${item.name} (${item.category}). Please provide more details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full border border-gold/30 text-gold py-2 md:py-4 rounded-none text-[90%] md:text-xs font-black uppercase tracking-widest hover:bg-gold hover:text-background transition-all flex items-center justify-center gap-1 md:gap-2"
                >
                  <MessageCircle size={12} className="md:w-4 md:h-4" /> <span className="text-[8px] md:text-[10px]">Inquire</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="py-20 text-center">
            <Layers className="mx-auto text-gold/20 mb-4" size={48} />
            <p className="text-foreground/40 font-display font-bold">No assets found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};
