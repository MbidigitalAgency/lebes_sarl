'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const projects = [
  {
    title: '13 Logements Batchenga',
    location: 'Yaoundé',
    description: 'Résidence moderne de 13 logements avec espaces verts et infrastructures de qualité.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
    year: '2023',
  },
  {
    title: 'Bâtiment R+3 UCAC',
    location: 'Yaoundé',
    description: 'Extension du campus universitaire avec salles de classe modernes et amphithéâtre.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80',
    year: '2022',
  },
  {
    title: 'Extension Bureaux ADC',
    location: 'Douala',
    description: 'Nouveau bâtiment administratif de 4 étages avec espaces de travail collaboratifs.',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80',
    year: '2023',
  },
];

export default function KeyProjectsSection() {
  return (
    <section className="py-20 bg-bgGray">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Réalisations"
          title="Projets Clés"
          description="Quelques-unes de nos réalisations les plus significatives"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-navy">
                  {project.year}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-navy mb-2">{project.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{project.location}</p>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                
                <Link
                  href="/projets"
                  className="inline-flex items-center gap-2 text-sky-600 font-medium text-sm group/link"
                >
                  <span>Voir le projet</span>
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/projets"
            className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3 rounded-full font-semibold hover:bg-sky-600 transition-all duration-300 hover:shadow-xl hover:scale-105 group"
          >
            <span>Tous nos projets</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}