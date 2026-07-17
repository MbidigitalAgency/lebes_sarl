'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AboutCTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-navy to-blue-900 text-white">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Prêt à Travailler Avec Nous ?
        </h2>
        <p className="text-xl text-white/80 mb-8">
          Contactez notre équipe pour discuter de votre projet
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 bg-white text-navy font-semibold px-8 py-4 rounded-full hover:shadow-2xl hover:scale-105 transition-all"
        >
          <span>Nous Contacter</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </section>
  );
}