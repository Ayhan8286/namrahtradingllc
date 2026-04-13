"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Bike, Car, Zap, Truck, Construction, ArrowRight, ShieldCheck, Globe, Building2 } from "lucide-react";

export const ServicesSection = ({ onFilterSelect }: { onFilterSelect: (cat: string) => void }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const services = [
    {
      id: "bikes",
      icon: Bike,
      title: "Keeta Bikes",
      desc: "Official Keeta urban delivery bikes — the only bike brand we offer. Built exclusively for last-mile GCC logistics fleets.",
      num: "01",
      filter: "Bikes"
    },
    {
      id: "cars",
      icon: Car,
      title: "Passenger Cars",
      desc: "All makes and models. GCC-specification sedans and hatchbacks sourced from every major manufacturer worldwide.",
      num: "02",
      filter: "Cars"
    },
    {
      id: "suvs",
      icon: Zap,
      title: "SUVs",
      desc: "All brands, all sizes — from compact crossovers to full-size luxury SUVs. GCC and international spec available.",
      num: "03",
      filter: "SUVs"
    },
    {
      id: "pickups",
      icon: Truck,
      title: "Pickup Trucks",
      desc: "All brands of light and mid-size pickup trucks. Fleet-ready and GCC-spec for enterprise and regional logistics.",
      num: "04",
      filter: "Pickups"
    },
    {
      id: "trailers",
      icon: Truck,
      title: "Heavy Trailer Trucks",
      desc: "All global brands of tractor-trailer combinations and semi-trucks for long-haul transportation across the GCC.",
      num: "05",
      filter: "Trailers"
    },
    {
      id: "machinery",
      icon: Construction,
      title: "Heavy Machinery",
      desc: "Full range of construction machinery — excavators, cranes, bulldozers, loaders, graders, and more. All leading brands.",
      num: "06",
      filter: "Heavy Machinery"
    }
  ];

  return (
    <section ref={containerRef} id="services" className="py-20 md:py-32 px-6 bg-background relative overflow-hidden">
      {/* Parallax Blobs */}
      <motion.div style={{ y: y1 }} className="absolute top-40 -left-20 w-80 h-80 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute bottom-40 -right-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">What we source</p>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">
              Global Trading <span className="text-gold-gradient">Sectors</span>
            </h2>
          </motion.div>
          <p className="text-foreground/40 max-w-sm text-sm leading-relaxed">
            A focused portfolio built for the Middle Eastern industrial and logistics market.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-surface glass-glow p-10 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-8 right-10 font-display font-black text-7xl text-white/5 select-none transition-colors group-hover:text-gold/10">
                {service.num}
              </div>
              <service.icon className="text-gold mb-8 group-hover:scale-110 transition-transform duration-500" size={40} />
              <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-foreground/50 text-sm leading-relaxed mb-10">
                {service.desc}
              </p>
              <button 
                onClick={() => onFilterSelect(service.filter)}
                className="inline-flex items-center gap-2 text-gold text-xs font-black uppercase tracking-widest group/link"
              >
                Browse <ArrowRight size={14} className="group-hover/link:translate-x-2 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Executive Corporate Services Section */}
        <div className="mt-32 pt-20 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">The Nmrah Advantage</p>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight">
                Executive <span className="text-gold-gradient">Corporate</span> Services
              </h2>
            </motion.div>
            <p className="text-foreground/40 max-w-sm text-sm leading-relaxed">
              Premium proxy solutions for asset acquisition and international trade in the GCC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Corporate Proxy Title",
                desc: "Safely buy, sell, and own assets on our company name. We act as your secure corporate proxy for property and industrial equipment handling in Saudi Arabia."
              },
              {
                icon: Globe,
                title: "Import & Export Proxy",
                desc: "Leverage our established trade licenses to move goods across borders. We manage the documentation, customs, and logistics under the Nmrah umbrella."
              },
              {
                icon: Building2,
                title: "Business Facility Hosting",
                desc: "Run your operations using our industrial credentials. We provide the licensed framework for you to execute business and projects without regulatory hurdles."
              }
            ].map((serv, i) => (
              <motion.div
                key={serv.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-surface p-10 rounded-3xl group border border-white/5 hover:border-gold/30 transition-all duration-500"
              >
                <div className="w-16 h-16 rounded-2xl bg-gold/10 flex items-center justify-center mb-8 border border-gold/20 group-hover:bg-gold group-hover:text-background transition-all duration-500">
                  <serv.icon size={32} />
                </div>
                <h3 className="font-display font-bold text-2xl mb-4 group-hover:text-gold transition-colors">{serv.title}</h3>
                <p className="text-foreground/50 text-sm leading-relaxed">{serv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
