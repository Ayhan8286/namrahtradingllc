"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Globe, Truck } from "lucide-react";

export const ProcessSection = () => {
  const steps = [
    {
      num: "01",
      title: "Consultation",
      desc: "Deep analysis of your fleet or industrial requirements. We define specs, brands, and target timelines.",
      icon: MessageCircle
    },
    {
      num: "02",
      title: "Global Sourcing",
      numLabel: "Step Two",
      desc: "Direct acquisition from our international network. Every asset undergoes a rigorous multi-point technical inspection.",
      icon: Globe
    },
    {
      num: "03",
      title: "Executive Facilitation",
      desc: "Seamless GCC delivery, corporate proxy setup, and asset documentation handled by our elite logistics team.",
      icon: Truck
    }
  ];

  return (
    <section id="process" className="py-20 md:py-32 px-6 bg-dark-surface/30 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">How we operate</p>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">
            The Sourcing <span className="text-gold-gradient">Journey</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent -translate-y-1/2 z-0" />
          
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full glass-surface flex items-center justify-center mb-8 border border-gold/30 shadow-[0_0_30px_rgba(201,168,76,0.1)] relative group">
                <div className="absolute inset-0 bg-gold/5 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500" />
                <step.icon className="text-gold relative z-10" size={32} />
                <div className="absolute -top-2 -right-2 bg-gold text-background text-[10px] font-black w-8 h-8 rounded-full flex items-center justify-center">
                  {step.num}
                </div>
              </div>
              <h3 className="font-display font-bold text-2xl mb-4 text-white uppercase tracking-tight">{step.title}</h3>
              <p className="text-foreground/40 text-sm leading-relaxed max-w-[280px]">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
