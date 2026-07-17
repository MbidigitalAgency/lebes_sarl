'use client';

import { motion, Variants } from 'framer-motion';
import Image from 'next/image';
import { Linkedin, Mail } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const team = [
  {
    name: 'Julien Mbala',
    role: 'Directrice Technique',
    bio: 'Assistance Architecte',
    image: '/landing/3.jpeg',
  },
  {
    name: 'Marion Zoa',
    role: 'Ingenieur d etude ',
    bio: 'Expert en gestion de chantiers complexes.',
    image: '/landing/2.jpeg',
  },
  {
    name: ' Zambo Fouda',
    role: 'Architecte',
    bio: 'Ingénieur en Chef avec 25 ans d\'expérience dans le BTP.',
    image: '/landing/5.jpeg',
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 30, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
};

export default function AboutTeam() {
  return (
    <section className="py-24 bg-bgGray">
      <div className="max-w-7xl mx-auto px-4">
        <SectionHeader
          subtitle="Notre Équipe"
          title="Des Experts à Votre Service"
          description="Une équipe passionnée et compétente pour mener à bien vos projets"
          centered
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12"
        >
          {team.map((member, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy mb-1">{member.name}</h3>
                <p className="text-sky-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm mb-4">{member.bio}</p>
                <div className="flex gap-3">
                  <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors">
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors">
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}