'use client';

import { motion, Variants } from 'framer-motion';
import { Facebook, Linkedin, Twitter, Instagram, Mail, Phone } from 'lucide-react';

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: Linkedin,
    url: 'https://linkedin.com/company/lebes-sarl',
    color: 'hover:bg-blue-600',
    bg: 'bg-blue-500',
  },
  {
    name: 'Facebook',
    icon: Facebook,
    url: 'https://facebook.com/lebes-sarl',
    color: 'hover:bg-blue-700',
    bg: 'bg-blue-600',
  },
  {
    name: 'Twitter',
    icon: Twitter,
    url: 'https://twitter.com/lebes-sarl',
    color: 'hover:bg-sky-500',
    bg: 'bg-sky-400',
  },
  {
    name: 'Instagram',
    icon: Instagram,
    url: 'https://instagram.com/lebes-sarl',
    color: 'hover:bg-pink-600',
    bg: 'bg-pink-500',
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
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 15,
    },
  },
};

export default function ContactSocial() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-2xl font-bold text-navy mb-4"
        >
          Suivez-nous sur les réseaux
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
          className="text-gray-600 mb-8"
        >
          Restez connecté pour suivre nos actualités et réalisations
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon;
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.1 }}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-14 h-14 rounded-full ${social.bg} text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300`}
                aria-label={social.name}
              >
                <Icon className="w-6 h-6" />
              </motion.a>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-200 flex flex-wrap justify-center gap-8"
        >
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-sky-500" />
            <span className="text-gray-600">+237 677 14 23 73</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-sky-500" />
            <span className="text-gray-600">lebesarl2000@yahoo.fr</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}