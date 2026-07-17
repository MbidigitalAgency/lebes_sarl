'use client';

import { motion, Variants } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const contactInfo = [
  {
    icon: Phone,
    title: 'Téléphone',
    value: '+237 677 14 23 73',
    description: 'Lun-Ven, 8h-18h',
    color: 'from-sky-400 to-blue-500',
    action: 'tel:+237677142373',
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'lebesarl2000@yahoo.fr',
    description: 'Réponse sous 24h',
    color: 'from-sky-400 to-blue-500',
    action: 'mailto:lebesarl2000@yahoo.fr',
  },
  {
    icon: MapPin,
    title: 'Adresse',
    value: 'Montée Anne-Rouge',
    description: 'Immeuble MOABI Voyages, Yaoundé',
    color: 'from-sky-400 to-blue-500',
    action: 'https://maps.google.com/?q=Yaoundé+Cameroun',
  },
  {
    icon: Clock,
    title: 'Horaires',
    value: 'Lun-Ven: 8h-18h',
    description: 'Sam: 9h-13h • Dim: Fermé',
    color: 'from-sky-400 to-blue-500',
    action: '#',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { 
    y: 20, 
    opacity: 0 
  },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

export default function ContactCards() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {contactInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                href={item.action}
                className="group block p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="inline-flex p-3 bg-blue/5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-6 w-6 text-transparent bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text" />
                </div>
                <h3 className="text-lg font-bold text-navy mt-4 mb-1 group-hover:text-sky-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-800 font-medium text-sm">{item.value}</p>
                <p className="text-gray-400 text-xs mt-1">{item.description}</p>
                <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}