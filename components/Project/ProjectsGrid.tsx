'use client';

import { Calendar, Building2, MapPin, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import Link from 'next/link';
import { useState } from 'react';
import { motion, Variants } from 'framer-motion';

const projects = [
  {
    title: '13 Logements Batchenga',
    client: 'SINOMACH',
    year: '2020',
    description:
      'Construction de 13 unités de logements résidentiels à Batchenga pour SINOMACH. Ce projet comprend des maisons individuelles modernes avec toutes les commodités, conçues pour offrir confort et qualité de vie aux résidents.',
    type: 'Résidentiel',
    location: 'Batchenga, Cameroun',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
  },
  {
    title: 'Bâtiment R+3 UCAC',
    client: 'École des Sciences de la Santé - UCAC',
    year: '2020',
    description:
      "Construction d'un bâtiment de quatre niveaux (R+3) pour l'École des Sciences de la Santé de l'UCAC. Infrastructure moderne et fonctionnelle conçue pour accueillir des activités d'enseignement et de recherche médicale.",
    type: 'Éducation',
    location: 'Yaoundé, Cameroun',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
  },
  {
    title: 'Salle Polyvalente Mouko',
    client: 'Ministère du Tourisme',
    year: '2019',
    description:
      "Réalisation d'une salle polyvalente à Mouko pour le Ministère du Tourisme. Espace multifonctionnel équipé pour accueillir des événements culturels, des conférences et des activités communautaires.",
    type: 'Infrastructure Publique',
    location: 'Mouko, Cameroun',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80',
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
  hidden: { y: 30, opacity: 0 },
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

export default function ProjectsGrid() {
  const [filter, setFilter] = useState('Tous');

  const filters = ['Tous', 'Résidentiel', 'Éducation', 'Infrastructure Publique'];
  
  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(project => project.type === filter);

  return (
    <section className="py-24 bg-bgGray" id="projects-list">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Notre Portfolio"
          title="Projets Réalisés"
          description="Découvrez la diversité et la qualité de nos réalisations à travers le Cameroun"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-10 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === f
                  ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-lg'
                  : 'bg-white text-navy hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects Grid - 3 columns on desktop */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-navy">
                  {project.year}
                </div>
                <div className="absolute top-4 left-4 bg-gradient-to-r from-sky-400 to-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {project.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-navy mb-3 group-hover:text-sky-600 transition-colors">
                  {project.title}
                </h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Building2 className="h-4 w-4 text-sky-500" />
                    <span>{project.client}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4 text-sky-500" />
                    <span>{project.location}</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {project.description}
                </p>

                <Link
                  href={`/projets/${project.title.toLowerCase().replace(/\s+/g, '-')}`}
                  className="inline-flex items-center gap-2 text-sky-600 font-medium text-sm group/link"
                >
                  <span>Voir les détails</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}