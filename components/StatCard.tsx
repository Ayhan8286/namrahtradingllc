"use client";

import React from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string;
  delay?: number;
}

export const StatCard = ({ label, value, delay = 0 }: StatCardProps) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="glass-surface p-8 rounded-2xl text-center group hover:border-gold/30 transition-colors"
  >
    <p className="font-display font-extrabold text-5xl text-gold mb-2">{value}</p>
    <p className="text-foreground/40 text-xs uppercase tracking-widest font-bold">{label}</p>
  </motion.div>
);
