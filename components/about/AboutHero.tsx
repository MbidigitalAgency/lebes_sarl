'use client';

import Image from 'next/image';
import { ArrowDown } from 'lucide-react';

export default function AboutHero() {
  return (
    <section className="relative h-[50vh] min-h-[400px] w-full overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/landing/hero/8.jpeg"
          alt="À propos de LEBES SARL"
          fill
          priority
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-br from-navy/70 via-transparent to-blue/70" />
      
      <div className="relative h-full flex items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">À Propos de Nous</h1>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mb-6" />
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Découvrez l'histoire, les valeurs et l'équipe qui font de LEBES SARL un partenaire de confiance
          </p>
          <button
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="inline-block mt-8 px-6 py-3 rounded-full bg-sky-400/20 backdrop-blur-xl text-white border border-sky-400/30 hover:bg-sky-500 transition-all"
          >
            <span>Découvrir</span>
            <ArrowDown className="inline-block ml-2 w-4 h-4 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}