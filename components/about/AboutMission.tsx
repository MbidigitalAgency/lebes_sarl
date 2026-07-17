'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Rocket } from 'lucide-react';

export default function AboutMission() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="p-8 text-center bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl"
          >
            <Target className="h-12 w-12 text-sky-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-navy mb-3">Notre Mission</h3>
            <p className="text-gray-600">
              Construire des espaces de vie et de travail de qualité qui améliorent le quotidien des Camerounais.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="p-8 text-center bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl"
          >
            <Eye className="h-12 w-12 text-sky-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-navy mb-3">Notre Vision</h3>
            <p className="text-gray-600">
              Devenir la référence de la construction durable et innovante au Cameroun et en Afrique centrale.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-8 text-center bg-gradient-to-br from-sky-50 to-blue-50 rounded-2xl"
          >
            <Rocket className="h-12 w-12 text-sky-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-navy mb-3">Notre Ambition</h3>
            <p className="text-gray-600">
              Accompagner le développement du Cameroun à travers des projets d'envergure et durables.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}