import React from "react";
import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-2xl w-full glass-surface p-12 md:p-20 rounded-none text-center border border-white/10 relative overflow-hidden">
        <div className="relative z-10">
          <div className="w-20 h-20 bg-gold/10 rounded-none flex items-center justify-center mx-auto mb-8">
            <Search className="text-gold" size={40} />
          </div>
          <h1 className="font-display font-extrabold text-5xl md:text-8xl mb-6">404</h1>
          <h2 className="font-display font-bold text-2xl md:text-3xl mb-8">Page Not Found</h2>
          <p className="text-foreground/60 mb-12 max-w-md mx-auto leading-relaxed">
            The industrial asset or service you are looking for has been moved or does not exist.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link 
              href="/"
              className="flex items-center justify-center gap-3 bg-gold text-background px-8 py-4 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-gold-light transition-all"
            >
              <Home size={18} /> Back to Home
            </Link>
            <Link 
              href="/fleet-and-equipment"
              className="flex items-center justify-center gap-3 glass-surface border border-white/10 text-white px-8 py-4 rounded-none font-bold text-sm uppercase tracking-widest hover:bg-white/5 transition-all"
            >
              Browse Fleet <ArrowLeft size={18} className="rotate-180" />
            </Link>
          </div>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-[100px] -z-0" />
      </div>
    </main>
  );
}
