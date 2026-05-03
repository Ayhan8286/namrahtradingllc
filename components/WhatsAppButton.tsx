"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const WhatsAppButton = () => (
  <motion.a 
    href="https://wa.me/966503022438"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    whileHover={{ scale: 1.1 }}
    className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[200] w-14 h-14 md:w-16 md:h-16 bg-gold rounded-full shadow-[0_0_30px_rgba(201,168,76,0.3)] flex items-center justify-center text-background hover:bg-gold-light transition-colors"
  >
    <MessageCircle size={24} className="md:hidden" />
    <MessageCircle size={28} className="hidden md:block" />
  </motion.a>
);
