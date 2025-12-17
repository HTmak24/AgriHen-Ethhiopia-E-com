// components/HeroSection.js
'use client';
import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-green-600 via-emerald-500 to-green-800 text-white">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Fresh Farm Basket
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Direct from Ethiopian farms — Teff, Coffee, Sesame and more. Organic, traceable and farmer-supported.
          </p>
          <button
            onClick={() => {
              if (typeof window !== 'undefined') {
                const el = document.getElementById('products')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
                else window.location.href = '/checkout'
              }
            }}
            className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            Order Now
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-50 to-transparent"></div>
    </section>
  );
};

export default HeroSection;