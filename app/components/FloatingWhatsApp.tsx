'use client';

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/918368273091?text=Hello%20Travelya!%20I%20would%20like%20help%20planning%20my%20trip."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Travelya on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 hover:scale-105 border-2 border-white/40"
    >
      <FaWhatsapp className="text-2xl animate-pulse" />
      <span className="hidden sm:inline font-bold text-sm tracking-wide">Chat on WhatsApp</span>
    </a>
  );
}
