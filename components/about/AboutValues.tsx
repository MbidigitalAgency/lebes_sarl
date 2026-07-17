'use client';

import { motion, Variants } from 'framer-motion';
import { Shield, Award, Heart, Target, Users, Clock } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const values = [
  {
    icon: Shield,
    title: 'Intégrité',
    description: 'Nous agissons avec honnêteté et transparence dans toutes nos relations.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Nous visons la perfection dans chaque détail de nos réalisations.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Heart,
    title: 'Engagement',
    description: 'Nous nous engageons pleinement pour la réussite de vos projets.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'Nous adoptons les dernières technologies et méthodes constructives.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Users,
    title: 'Esprit d\'équipe',
    description: 'Nous collaborons étroitement avec nos clients et partenaires.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Clock,
    title: 'Fiabilité',
    description: 'Nous respectons nos engagements et vos délais.',
    color: 'from-sky-400 to-blue-500',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100, damping: 12 },
  },
};

export default function AboutValues() {
  return (
    <section className="py-24 bg-bgGray">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader
          subtitle="Nos Valeurs"
          title="Ce Qui Nous Anime"
          description="Des principes forts qui guident notre action au quotidien"
          centered
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
        >
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="group p-8 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <div className="inline-flex p-3 bg-blue/5 rounded-xl group-hover:scale-110 transition-transform">
                  <Icon className="h-6 w-6 text-transparent bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text" />
                </div>
                <h3 className="text-xl font-bold text-navy mt-4 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}