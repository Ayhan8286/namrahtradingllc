"use client";

import React from "react";

interface StatCardProps {
  label: string;
  value: string;
  delay?: number;
}

export const StatCard = ({ label, value }: StatCardProps) => (
  <div 
    className="glass-surface p-3 md:p-8 rounded-none text-center group hover:border-gold/30 transition-colors"
  >
    <p className="font-display font-extrabold text-xl md:text-5xl text-gold mb-1 md:mb-2 tracking-tight md:tracking-tighter">{value}</p>
    <p className="text-foreground/40 text-[8px] md:text-xs uppercase tracking-widest font-bold">{label}</p>
  </div>
);
