"use client";

import Link from "next/link";
import { ArrowRight, Building2, HardHat, Award, Clock } from 'lucide-react';

const stats = [
  { value: '100+', label: 'Projets réalisés', icon: Building2 },
  { value: '20+', label: "Experts dédiés", icon: HardHat },
  { value: '15+', label: "Ans d'expertise", icon: Award },
  { value: '50+', label: 'Clients satisfaits', icon: Clock },
];

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Premium Background with Gradient and Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy to-blue-900">
        {/* Animated Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite',
          }}
        />
        
        {/* Floating Orbs */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/50" />
      </div>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content */}
        <div className="text-center">
          {/* Premium Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium tracking-wider">
              PRÊT À CONSTRUIRE VOTRE PROJET ?
            </span>
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
          </div>

          {/* Main Title with Gradient */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Transformons Vos Idées en
            <span className="block bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
              Réalités Exceptionnelles
            </span>
          </h2>

          {/* Description */}
          <p className="text-lg text-white/80 max-w-3xl mx-auto mb-10">
            Rejoignez les nombreux clients qui nous ont fait confiance pour leurs projets 
            de construction. Ensemble, créons des espaces qui inspirent et perdurent.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 hover:border-sky-400/50"
                >
                  <Icon className="w-8 h-8 text-sky-400 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                  <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-xs text-white/60 uppercase tracking-wider">{stat.label}</div>
                </div>
              );
            })}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-semibold px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105"
            >
              <span className="relative z-10">Commencer Votre Projet</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </Link>

            <Link
              href="/projets"
              className="group relative inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:bg-white/20 hover:scale-105"
            >
              <span>Voir Nos Réalisations</span>
              <Building2 className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}