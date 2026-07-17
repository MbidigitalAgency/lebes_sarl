'use client';

import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectsCTA() {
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
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8"
        >
          <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
          <span className="text-white/90 text-sm font-medium tracking-wider">
            VOUS AVEZ UN PROJET SIMILAIRE ?
          </span>
          <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
        >
          Prêt à Réaliser Votre
          <span className="block bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
            Projet de Construction ?
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-white/80 max-w-2xl mx-auto mb-10"
        >
          Bénéficiez de la même expertise et du même engagement que nos clients précédents. 
          Discutons de votre projet dès aujourd'hui.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Link
            href="/contact"
            className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-semibold px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30"
          >
            <span className="relative z-10">Demander une consultation</span>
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
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center items-center gap-8 mt-12 text-white/60 text-sm"
        >
          <div className="flex items-center gap-2">
            <span className="text-sky-400 font-bold">50+</span>
            <span>Projets réalisés</span>
          </div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="flex items-center gap-2">
            <span className="text-sky-400 font-bold">10+</span>
            <span>Partenaires</span>
          </div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="flex items-center gap-2">
            <span className="text-sky-400 font-bold">5+</span>
            <span>Villes</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}