'use client';

import { ClipboardList, PenTool, HardHat, HeartHandshake } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const steps = [
  {
    icon: ClipboardList,
    title: 'Consultation & Étude',
    description:
      "Nous commençons par une analyse approfondie de vos besoins, des contraintes techniques et des opportunités du terrain. Cette phase inclut les études de faisabilité et les consultations avec les parties prenantes.",
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: PenTool,
    title: 'Conception & Planification',
    description:
      'Nos architectes et ingénieurs élaborent des plans détaillés, obtiennent les permis nécessaires et établissent un budget précis. Chaque détail est pensé pour optimiser votre investissement.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: HardHat,
    title: 'Réalisation & Suivi',
    description:
      "La phase de construction est exécutée avec rigueur, sous la supervision constante de nos chefs de projet. Nous garantissons le respect des délais, des normes de qualité et des budgets convenus.",
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: HeartHandshake,
    title: 'Service Après-Projet',
    description:
      "Notre engagement ne s'arrête pas à la livraison. Nous assurons un suivi complet, des garanties et un service de maintenance pour garantir la pérennité de votre investissement.",
    color: 'from-sky-400 to-blue-500',
  },
];

export default function ApproachSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Notre Méthodologie"
          title="Une Approche en 4 Étapes"
          description="De la conception à la réalisation, nous vous accompagnons à chaque phase de votre projet"
        />

        <div className="relative mt-16">
          {/* Connecting Line (hidden on mobile) */}
          <div className="absolute top-24 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 hidden lg:block" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group">
                {/* Step Number */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                  {index + 1}
                </div>

                {/* Icon Container */}
                <div className="pt-8 text-center">
                  <div className="inline-flex p-4 bg-blue/5 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="h-12 w-12 text-sky-500" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-navy mt-6 mb-3">{step.title}</h3>

                  {/* Description */}
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>

                  {/* Bottom Gradient Line */}
                  <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mt-4 rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}