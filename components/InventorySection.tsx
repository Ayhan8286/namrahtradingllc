"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MessageCircle, Layers } from "lucide-react";
import { inventoryData } from "./inventory-data";

export const InventorySection = ({ 
  activeFilter, 
  setActiveFilter,
  onInquire
}: { 
  activeFilter: string; 
  setActiveFilter: (cat: string) => void;
  onInquire: (name: string, cat: string) => void;
}) => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yLine = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const categories = ["All", "Bikes", "Cars", "SUVs", "Pickups", "Trailers", "Heavy Machinery"];
  
  const filteredItems = activeFilter === "All" 
    ? inventoryData 
    : inventoryData.filter(item => item.category === activeFilter);

  return (
    <section ref={containerRef} id="inventory" className="py-20 md:py-32 px-6 relative overflow-hidden">
      {/* Parallax Background Line */}
      <motion.div 
        style={{ y: yLine }}
        className="absolute top-0 right-0 w-[1px] h-[150%] bg-gradient-to-b from-transparent via-gold/10 to-transparent rotate-12 pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">Market coverage</p>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">
              Trading & Asset <span className="text-gold-gradient">Acquisition</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  activeFilter === cat 
                    ? "bg-gold text-background" 
                    : "glass-surface text-foreground/60 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group glass-surface glass-glow rounded-3xl overflow-hidden flex flex-col"
              >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-gold text-background text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span className="glass-surface border-white/20 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-lg">
                      {item.badge}
                    </span>
                  )}
                </div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-display font-extrabold text-2xl uppercase tracking-tighter">{item.name}</h3>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <p className="text-foreground/50 text-sm leading-relaxed mb-8 flex-grow">
                  {item.description}
                </p>
                <button 
                  onClick={() => onInquire(item.name, item.category)}
                  className="w-full border border-gold/30 text-gold py-4 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gold hover:text-background transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle size={16} /> Inquire Details
                </button>
              </div>
            </motion.div>
          ))}
          </AnimatePresence>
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
