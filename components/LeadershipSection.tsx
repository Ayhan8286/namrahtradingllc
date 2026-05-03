"use client";

import React from "react";
import NextImage from "next/image";
import { motion } from "framer-motion";
import { ShieldCheck, Quote } from "lucide-react";

export const LeadershipSection = () => {
  const leaders = [
    {
      name: "Muhammad Shahzad",
      title: "Founder & Managing Director",
      image: "/owner.jpg",
      delay: 0
    },
    {
      name: "Talha Javed",
      title: "Chief Executive Officer",
      image: "/ceo.png",
      delay: 0.2
    }
  ];

  return (
    <section id="leadership" className="py-12 md:py-32 px-6 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 max-w-4xl mx-auto">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-6">Executive Leadership</p>
          <h2 className="font-display font-extrabold text-3xl md:text-6xl leading-tight mb-6 md:mb-8 text-white">
            The Visionary <span className="text-gold-gradient">Leadership</span>
          </h2>
          <div className="relative inline-block">
            <Quote className="absolute -top-6 -left-8 text-gold/10 w-16 h-16 pointer-events-none" />
            <p className="text-foreground/70 text-base md:text-xl leading-relaxed italic font-light px-8">
              "Our mission is to redefine industrial sourcing in the GCC through precision, speed, and executive-level facilitation."
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-20 lg:gap-32">
          {leaders.map((leader, i) => (
            <motion.div 
              key={leader.name}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: leader.delay }}
              className="group max-w-[420px] mx-auto w-full"
            >
              <div className="relative mb-8">
                <div className="relative z-10 rounded-2xl md:rounded-[40px] overflow-hidden border border-white/10 shadow-2xl aspect-[4/5]">
                  <NextImage 
                    src={leader.image} 
                    alt={`${leader.name} - ${leader.title}`} 
                    fill
                    sizes="(max-width: 768px) 45vw, 400px"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                </div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-6 -left-6 w-32 h-32 bg-gold/10 blur-[60px] rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-gold/5 blur-[80px] rounded-full pointer-events-none" />
              </div>

              <div className="text-center">
                <h3 className="font-display font-bold text-base md:text-3xl text-white mb-1 md:mb-2 group-hover:text-gold transition-colors tracking-tight">
                  {leader.name}
                </h3>
                <p className="text-gold text-[8px] md:text-xs font-bold uppercase tracking-[0.2em] leading-tight">
                  {leader.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Credentials Bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12">
          {[
            { label: "Fleet Units", value: "700+" },
            { label: "Registered Capital", value: "SAR 30M" },
            { label: "Licensed Entities", value: "2" },
            { label: "Asset Categories", value: "6" }
          ].map((stat, idx) => (
            <div key={idx} className="text-center md:text-left">
              <p className="text-2xl md:text-3xl font-display font-bold text-white mb-1">{stat.value}</p>
              <p className="text-foreground/30 text-[10px] md:text-xs uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
