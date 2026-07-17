'use client';

import { motion } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';

const partners = [
  {
    name: 'SINOMACH',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Construction',
  },
  {
    name: 'ADC',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Aéroports',
  },
  {
    name: 'UCAC',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Éducation',
  },
  {
    name: 'AFD',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Développement',
  },
  {
    name: 'UN Economic Commission',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'International',
  },
  {
    name: 'ESCAM SCI',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Immobilier',
  },
  {
    name: 'Ministère du Tourisme',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Gouvernement',
  },
  {
    name: 'Mairie de Yaoundé',
    logo: 'https://developindiaonline.com/assets/logo/dio.svg',
    category: 'Municipal',
  },
];

// Duplicate partners for seamless infinite scroll
const infinitePartners = [...partners, ...partners, ...partners, ...partners];

export default function PartnersSectionSimple() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Collaborations"
          title="Nos Partenaires"
          description="Des organisations de premier plan qui nous font confiance"
          centered
        />

        {/* Auto-scrolling slider with CSS */}
        <div className="relative mt-16 overflow-hidden">
          {/* Gradient fade edges */}
          <div className="absolute left-0 top-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling container */}
          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
            className="flex gap-6"
          >
            {infinitePartners.map((partner, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-48"
              >
                <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-sky-200 group">
                  <div className="h-20 flex items-center justify-center mb-3">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-12 w-auto grayscale group-hover:grayscale-0 transition-all duration-300"
                    />
                  </div>
                  <h3 className="font-bold text-navy text-center text-sm group-hover:text-sky-600 transition-colors">
                    {partner.name}
                  </h3>
                  <p className="text-xs text-gray-400 text-center mt-1">
                    {partner.category}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Credit Line */}
        <div className="text-center mt-16 pt-8 border-t border-gray-200">
          <p className="text-gray-400 text-sm">
            Design & Develop by{' '}
            <a
              href="https://www.linkedin.com/in/imayushshrivastava/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-500 hover:text-sky-600 transition-colors"
            >
              @imayushshrivastava
            </a>{' '}
            Under{' '}
            <a
              href="https://www.google.com/search?q=develop+india+online"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sky-500 hover:text-sky-600 transition-colors"
            >
              DIO
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}