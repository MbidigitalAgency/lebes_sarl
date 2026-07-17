'use client';

import Link from 'next/link';
import { ArrowRight, Phone, Mail } from 'lucide-react';

export default function ServicesCTA() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy to-blue-900">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
          <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium tracking-wider">
            PRÊT À CONSTRUIRE VOTRE PROJET ?
          </span>
          <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
        </div>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Transformons Vos Idées en
          <span className="block bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
            Réalités Exceptionnelles
          </span>
        </h2>

        {/* Description */}
        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-10">
          Contactez-nous dès aujourd'hui pour discuter de votre projet. Notre équipe est prête à vous accompagner.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-semibold px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30"
          >
            <span className="relative z-10">Demander un devis</span>
            <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Link>

          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-semibold px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:bg-white/20 hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            <span>+237 677 14 23 73</span>
          </Link>
        </div>

        {/* Contact Info */}
        <div className="flex flex-wrap justify-center items-center gap-6 mt-12 text-white/60 text-sm">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>lebesarl2000@yahoo.fr</span>
          </div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="flex items-center gap-2">
            <span>Lun - Ven: 8h00 - 18h00</span>
          </div>
        </div>
      </div>
    </section>
  );
}