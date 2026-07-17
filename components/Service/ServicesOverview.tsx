'use client';

import { MapPin, Ruler, Building, CheckCircle, ArrowRight, Compass, Trees, Factory, Home, Building2 } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const services = [
  {
    icon: Compass,
    title: 'Aménagement Foncier',
    description:
      "LEBES SARL offre des services complets d'aménagement foncier, incluant la planification stratégique des terrains, la régulation des sols, et la mise en conformité avec les normes urbanistiques nationales et internationales.",
    features: [
      'Études topographiques et géotechniques',
      'Planification et lotissement de terrains',
      'Régulation et assainissement des sols',
      "Conformité aux normes d'urbanisme",
      'Gestion durable des espaces fonciers',
    ],
    color: 'from-emerald-500 to-teal-500',
    bgLight: 'bg-emerald-50',
    icon2: Trees,
  },
  {
    icon: Building2,
    title: 'Urbanisme',
    description:
      "Notre expertise en urbanisme nous permet de concevoir des espaces urbains innovants et fonctionnels qui répondent aux besoins des communautés modernes tout en respectant l'environnement et le patrimoine culturel.",
    features: [
      'Planification urbaine stratégique',
      'Conception de quartiers résidentiels',
      "Développement d'infrastructures publiques",
      "Études d'impact environnemental",
      'Revitalisation urbaine et modernisation',
    ],
    color: 'from-blue-500 to-indigo-500',
    bgLight: 'bg-blue-50',
    icon2: Home,
  },
  {
    icon: Factory,
    title: 'Construction & BTP',
    description:
      'Fort de notre expérience dans le secteur du BTP, nous réalisons des projets de construction de haute qualité, allant des bâtiments résidentiels aux infrastructures industrielles et commerciales complexes.',
    features: [
      'Construction de bâtiments résidentiels (R+3 et plus)',
      'Projets commerciaux et industriels',
      'Infrastructure publique et équipements collectifs',
      'Rénovation et extension de bâtiments existants',
      'Gestion complète de projets clés en main',
    ],
    color: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50',
    icon2: Building,
  },
];

// Animation variants with proper typing
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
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

const statVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function ServicesOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden" id="services-list">
      {/* Background decorative elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 0.3, scale: 1 } : {}}
        transition={{ duration: 1 }}
        className="absolute top-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0 }}
        animate={isInView ? { opacity: 0.3, scale: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            subtitle="Notre Expertise"
            title="Services Complets"
            description="Des solutions intégrées pour tous vos projets de construction et d'aménagement"
          />
        </motion.div>

        <motion.div 
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-16"
        >
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const IconComponent2 = service.icon2;
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                className="group relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500 overflow-hidden"
              >
                {/* Animated gradient background on hover */}
                <motion.div 
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  initial={false}
                  whileHover={{ opacity: 0.1 }}
                />

                {/* Top gradient bar with animation */}
                <motion.div 
                  className={`h-2 w-full bg-gradient-to-r ${service.color}`}
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.2 * index }}
                  style={{ originX: 0 }}
                />

                <div className="p-8">
                  {/* Icon with animated background */}
                  <div className="relative mb-8">
                    <motion.div 
                      className={`absolute inset-0 ${service.bgLight} rounded-2xl blur-xl`}
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                    <motion.div 
                      className={`relative w-20 h-20 ${service.bgLight} rounded-2xl flex items-center justify-center`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <IconComponent className={`h-10 w-10 text-transparent bg-gradient-to-r ${service.color} bg-clip-text`} />
                    </motion.div>
                    
                    {/* Secondary icon that appears on hover */}
                    <motion.div 
                      className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center"
                      initial={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1, opacity: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    >
                      <IconComponent2 className={`h-5 w-5 text-transparent bg-gradient-to-r ${service.color} bg-clip-text`} />
                    </motion.div>
                  </div>

                  {/* Title with gradient on hover */}
                  <motion.h2 
                    className="text-2xl font-bold text-navy mb-4"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {service.title}
                  </motion.h2>

                  {/* Description with fade-in on scroll */}
                  <motion.p 
                    className="text-gray-600 leading-relaxed mb-6"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.3 + (0.1 * index) }}
                  >
                    {service.description}
                  </motion.p>

                  {/* Features with checkmarks */}
                  <div className="space-y-3 mb-8">
                    {service.features.slice(0, 4).map((feature, idx) => (
                      <motion.div 
                        key={idx} 
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.4, delay: 0.5 + (0.1 * idx) }}
                      >
                        <motion.div
                          whileHover={{ scale: 1.2, rotate: 360 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <CheckCircle className={`h-5 w-5 flex-shrink-0 text-transparent bg-gradient-to-r ${service.color} bg-clip-text`} />
                        </motion.div>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Learn more link */}
                  <motion.div
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Link
                      href={`#${service.title.toLowerCase().replace(/\s+/g, '-')}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-navy group/link"
                    >
                      <span>En savoir plus</span>
                      <motion.div
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.div>
                    </Link>
                  </motion.div>
                </div>

                {/* Decorative corner element */}
                <motion.div 
                  className={`absolute -bottom-10 -right-10 w-24 h-24 bg-gradient-to-r ${service.color} rounded-full blur-2xl`}
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 0.2, scale: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom stats with animations */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { value: '20+', label: "Années d'expertise", delay: 0.2 },
            { value: '100+', label: 'Projets réalisés', delay: 0.3 },
            { value: '50+', label: 'Clients satisfaits', delay: 0.4 },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={statVariants}
              className="text-center group"
            >
              <motion.div 
                className="text-5xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-gray-500 mt-2">{stat.label}</div>
              
              {/* Animated underline on hover */}
              <motion.div 
                className="h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-2"
                initial={{ width: 0 }}
                whileHover={{ width: '50%' }}
                transition={{ duration: 0.3 }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}