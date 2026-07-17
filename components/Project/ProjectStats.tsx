'use client';

import { motion, Variants } from 'framer-motion';
import SectionHeader from '@/components/ui/SectionHeader';
import { 
  FaHardHat, 
  FaCity, 
  FaSmile, 
  FaKey 
} from 'react-icons/fa';
import { 
  GiConcreteBag, 
  GiTrowel, 
  GiCrane, 
  GiBulldozer 
} from 'react-icons/gi';

const stats = [
  {
    mainIcon: FaHardHat,
    hoverIcon: GiConcreteBag,
    value: '50+',
    label: 'Projets réalisés',
    color: 'from-sky-400 to-blue-500',
    bgColor: 'bg-sky-50',
  },
  {
    mainIcon: FaCity,
    hoverIcon: GiTrowel,
    value: '5+',
    label: 'Villes couvertes',
    color: 'from-sky-400 to-blue-500',
    bgColor: 'bg-blue-50',
  },
  {
    mainIcon: FaSmile,
    hoverIcon: GiCrane,
    value: '20+',
    label: 'Clients satisfaits',
    color: 'from-sky-400 to-blue-500',
    bgColor: 'bg-indigo-50',
  },
  {
    mainIcon: FaKey,
    hoverIcon: GiBulldozer,
    value: '100%',
    label: 'Clés remises',
    color: 'from-sky-400 to-blue-500',
    bgColor: 'bg-cyan-50',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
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

export default function ProjectStats() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-sky-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 translate-x-1/3 translate-y-1/3" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          subtitle="Impact"
          title="Notre Empreinte"
          description="Quelques chiffres qui témoignent de notre engagement et de notre expertise"
          centered
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12"
        >
          {stats.map((stat, index) => {
            const MainIcon = stat.mainIcon;
            const HoverIcon = stat.hoverIcon;
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="group relative text-center p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
              >
                {/* Animated background pattern */}
                <motion.div 
                  className={`absolute inset-0 ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  initial={false}
                  animate={false}
                />
                
                {/* Icon container with dual icons */}
                <div className="relative h-24 w-24 mx-auto mb-4">
                  {/* Main icon */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ rotate: 0, scale: 1 }}
                    whileHover={{ rotate: 360, scale: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className={`p-4 rounded-2xl bg-gradient-to-r ${stat.color} bg-opacity-10`}>
                      <MainIcon className="h-10 w-10 text-white" />
                    </div>
                  </motion.div>

                  {/* Hover icon (appears on hover) */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ rotate: -180, scale: 0 }}
                    whileHover={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-500 shadow-lg">
                      <HoverIcon className="h-10 w-10 text-white" />
                    </div>
                  </motion.div>
                </div>

                {/* Value with animated counter effect */}
                <motion.div 
                  className="text-4xl font-bold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent mt-2 mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {stat.value}
                </motion.div>

                {/* Label */}
                <div className="text-gray-600 text-sm font-medium">{stat.label}</div>

                {/* Animated underline */}
                <motion.div 
                  className="h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-4 rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: '50%' }}
                  transition={{ duration: 0.3 }}
                />

                {/* Floating particles on hover */}
                <motion.div
                  className="absolute -top-2 -right-2 w-6 h-6 bg-sky-400 rounded-full blur-md opacity-0 group-hover:opacity-60"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1.5 }}
                  transition={{ duration: 0.3 }}
                />
                <motion.div
                  className="absolute -bottom-2 -left-2 w-8 h-8 bg-blue-400 rounded-full blur-md opacity-0 group-hover:opacity-60"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1.5 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional decorative elements */}
        <motion.div 
          className="flex justify-center gap-2 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}