'use client';

import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

export default function ServicesHero() {
  return (
    <section className="relative h-[45vh] min-h-[350px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/landing/hero/1.JPG"
          alt="Services LEBES SARL"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/70 via-transparent to-blue/70" />

      {/* Content */}
      <div className="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Nos Services
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mb-5" />
          <p className="text-base text-white/80 max-w-xl mx-auto">
            Expertise et innovation pour vos projets les plus ambitieux
          </p>
          
          {/* Button matching the mobile menu Contact Us style */}
  <button
  onClick={() => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth'
    });
  }}
  className="inline-block mt-8 px-6 py-3 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg bg-sky-500 text-white border border-sky-500 hover:bg-sky-600 hover:border-sky-600 hover:shadow-lg hover:shadow-sky-500/30"
>
  <span>Découvrir</span>
  <ArrowDown className="inline-block ml-2 w-4 h-4 animate-bounce" />
</button>
        </div>
      </div>
    </section>
  );
}