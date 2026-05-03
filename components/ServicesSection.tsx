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
    <section ref={containerRef} id="services" className="py-10 md:py-32 px-6 bg-background relative overflow-hidden">
      {/* Parallax Blobs */}
      <motion.div style={{ y: y1 }} className="absolute top-40 -left-20 w-80 h-80 bg-gold/5 blur-[100px] rounded-full pointer-events-none" />
      <motion.div style={{ y: y2 }} className="absolute bottom-40 -right-20 w-96 h-96 bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">What we source</p>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight tracking-tight md:tracking-tighter">
              Global Trading <span className="text-gold-gradient">Sectors</span>
            </h2>
          </motion.div>
          <p className="text-foreground/40 max-w-sm text-sm leading-relaxed">
            A focused portfolio built for the Middle Eastern industrial and logistics market.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass-surface glass-glow p-4 md:p-10 rounded-2xl md:rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-8 right-10 font-display font-black text-7xl text-white/5 select-none transition-colors group-hover:text-gold/10 hidden md:block">
                {service.num}
              </div>
              <service.icon className="text-gold mb-4 md:mb-8 group-hover:scale-110 transition-transform duration-500 w-8 h-8 md:w-10 md:h-10" />
              <h3 className="font-display font-bold text-lg md:text-2xl mb-2 md:mb-4 group-hover:text-gold transition-colors">
                {service.title}
              </h3>
              <p className="text-foreground/50 text-[10px] md:text-sm leading-relaxed mb-6 md:mb-10 hidden md:block">
                {service.desc}
              </p>
              <a 
                href="#inventory"
                data-browse-filter={service.filter}
                className="browse-link inline-flex items-center gap-1 md:gap-2 text-gold text-[8px] md:text-xs font-black uppercase tracking-widest group/link"
              >
                Browse <ArrowRight size={10} className="md:w-3.5 md:h-3.5 group-hover/link:translate-x-2 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Executive Corporate Services Section */}
        <div className="mt-32 pt-20 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="font-display font-semibold text-gold tracking-widest text-xs uppercase mb-4">The Namrah Advantage</p>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight tracking-tight md:tracking-tighter">
                Executive <span className="text-gold-gradient">Corporate</span> Services
              </h2>
            </motion.div>
            <p className="text-foreground/40 max-w-sm text-sm leading-relaxed">
              Premium fleet management, leasing, and agency solutions for corporate operations in the GCC.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "Corporate Fleet Leasing",
                desc: "Namrah Trading owns and leases a 700+ unit fleet of vehicles, pickups, trucks, and heavy machinery to corporate clients across Saudi Arabia. We handle ownership, registration, insurance, and compliance — your business operates the assets under a standard commercial lease agreement."
              },
              {
                icon: Globe,
                title: "Licensed Import & Export Agency",
                desc: "As a fully licensed Saudi trading company, Namrah handles end-to-end procurement, import, customs clearance, and GCC delivery of vehicles and machinery on behalf of our clients. We act as your sourcing agent — not your license holder."
              },
              {
                icon: Building2,
                title: "Integrated Fleet Management Services",
                desc: "Through our sister company Gulf Namrah Transport (شركة نمرة الخليجية للنقليات), we provide complete fleet management services including vehicle registration, maintenance scheduling, driver allocation, GPS tracking, insurance, and logistics dispatch — fully compliant with Saudi Ministry of Transport regulations."
              }
            ].map((serv, i) => (
              <motion.div
                key={serv.title}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-surface p-4 md:p-10 rounded-2xl md:rounded-3xl group border border-white/5 hover:border-gold/30 transition-all duration-500"
              >
                <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gold/10 flex items-center justify-center mb-4 md:mb-8 border border-gold/20 group-hover:bg-gold group-hover:text-background transition-all duration-500 text-gold group-hover:text-background">
                  <serv.icon size={20} className="md:w-8 md:h-8" />
                </div>
                <h3 className="font-display font-bold text-lg md:text-2xl mb-2 md:mb-4 group-hover:text-gold transition-colors">{serv.title}</h3>
                <p className="text-foreground/50 text-[10px] md:text-sm leading-relaxed hidden md:block">{serv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
