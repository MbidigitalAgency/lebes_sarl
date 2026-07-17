import { Award, Users, Clock, Shield, Target, Heart } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const reasons = [
  {
    icon: Award,
    title: '20+ Ans d\'Expertise',
    description: 'Deux décennies à construire et aménager le Cameroun avec professionnalisme.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Users,
    title: 'Équipe Qualifiée',
    description: 'Ingénieurs, architectes et techniciens hautement spécialisés et passionnés.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Shield,
    title: 'Normes de Qualité',
    description: 'Respect strict des normes ISO et des standards internationaux de construction.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Clock,
    title: 'Respect des Délais',
    description: 'Engagement ferme sur les calendriers de livraison de vos projets.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Target,
    title: 'Certifications',
    description: 'QUALIBAT, OPQIBI, MINTP - Des labels qui attestent notre sérieux.',
    color: 'from-sky-400 to-blue-500',
  },
  {
    icon: Heart,
    title: 'Approche Client',
    description: 'Une relation de confiance basée sur l\'écoute et la transparence.',
    color: 'from-sky-400 to-blue-500',
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Pourquoi Nous"
          title="Pourquoi Choisir LEBES SARL ?"
          description="Des raisons solides de nous confier vos projets"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="inline-flex p-3 bg-blue/5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <reason.icon className="h-8 w-8 text-sky-500" />
              </div>
              
              <h3 className="text-xl font-bold text-navy mt-5 mb-3">{reason.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{reason.description}</p>
              
              <div className="w-12 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mt-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center items-center gap-8 mt-16 pt-8 border-t border-gray-200">
          <div className="text-gray-400 text-sm tracking-wider font-semibold">CERTIFIÉ ISO 9001</div>
          <div className="w-1 h-1 bg-gray-300 rounded-full" />
          <div className="text-gray-400 text-sm tracking-wider font-semibold">QUALIBAT</div>
          <div className="w-1 h-1 bg-gray-300 rounded-full" />
          <div className="text-gray-400 text-sm tracking-wider font-semibold">OPQIBI</div>
          <div className="w-1 h-1 bg-gray-300 rounded-full" />
          <div className="text-gray-400 text-sm tracking-wider font-semibold">MINTP</div>
        </div>
      </div>
    </section>
  );
}