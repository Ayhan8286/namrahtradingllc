"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { MessageCircle, Layers } from "lucide-react";
import { inventoryData } from "./inventory-data";

export const InventorySection = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const yLine = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const categories = ["All", "Bikes", "Cars", "SUVs", "Pickups", "Trailers", "Heavy Machinery"];

  return (
    <section ref={containerRef} id="inventory" className="py-10 md:py-32 px-6 relative overflow-hidden">
      {/* Parallax Background Line */}
      <motion.div 
        style={{ y: yLine }}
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
                data-filter={cat}
                className={`inventory-filter-btn px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  cat === "All" 
                    ? "bg-gold text-background active-filter" 
                    : "glass-surface text-foreground/60 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
            {inventoryData.map((item) => (
              <div
                key={item.id}
                data-item-category={item.category}
                className="inventory-item group glass-surface glass-glow rounded-3xl overflow-hidden flex flex-col transition-all duration-500 ease-out"
              >
              <div className="relative h-32 sm:h-48 md:h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                
                <div className="absolute top-6 left-6 flex gap-2">
                  <span className="bg-gold text-background text-[8px] md:text-[10px] font-black uppercase tracking-widest px-2 py-0.5 md:px-3 md:py-1 rounded-md md:rounded-lg">
                    {item.category}
                  </span>
                  {item.badge && (
                    <span className="glass-surface border-white/20 text-white text-[8px] md:text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 md:px-3 md:py-1 rounded-md md:rounded-lg">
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
                  className="w-full border border-gold/30 text-gold py-2 md:py-4 rounded-lg md:rounded-xl text-[90%] md:text-xs font-black uppercase tracking-widest hover:bg-gold hover:text-background transition-all flex items-center justify-center gap-1 md:gap-2"
                >
                  <MessageCircle size={12} className="md:w-4 md:h-4" /> <span className="text-[8px] md:text-[10px]">Inquire</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        <div id="no-inventory-message" className="py-20 text-center" style={{ display: 'none' }}>
          <Layers className="mx-auto text-gold/20 mb-4" size={48} />
          <p className="text-foreground/40 font-display font-bold">No assets found in this category.</p>
        </div>
      </div>
      
      {/* Framework Independent Safety Script */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            var buttons = document.querySelectorAll('.inventory-filter-btn');
            var items = document.querySelectorAll('.inventory-item');
            var noMessage = document.getElementById('no-inventory-message');

            if (!buttons || buttons.length === 0) return;

            buttons.forEach(function(btn) {
              btn.addEventListener('click', function(e) {
                e.preventDefault();
                var filter = this.getAttribute('data-filter');
                
                // Update active button styling
                buttons.forEach(function(b) {
                  b.classList.remove('bg-gold', 'text-background', 'active-filter');
                  b.classList.add('glass-surface', 'text-foreground/60');
                });
                this.classList.remove('glass-surface', 'text-foreground/60');
                this.classList.add('bg-gold', 'text-background', 'active-filter');

                var visibleCount = 0;
                
                // Filter items
                items.forEach(function(item) {
                  var category = item.getAttribute('data-item-category');
                  if (filter === 'All' || category === filter) {
                    item.style.display = 'flex';
                    visibleCount++;
                  } else {
                    item.style.display = 'none';
                  }
                });

                // Show no message if empty
                if (noMessage) {
                  noMessage.style.display = visibleCount === 0 ? 'block' : 'none';
                }
              });
            });

            var browseLinks = document.querySelectorAll('.browse-link');
            browseLinks.forEach(function(link) {
              link.addEventListener('click', function() {
                var targetFilter = this.getAttribute('data-browse-filter');
                if (!targetFilter) return;
                var targetBtn = document.querySelector('.inventory-filter-btn[data-filter="' + targetFilter + '"]');
                if (targetBtn) {
                  // Trigger the native click to filter
                  targetBtn.click();
                }
              });
            });
          });
        `
      }} />
    </section>
  );
};
