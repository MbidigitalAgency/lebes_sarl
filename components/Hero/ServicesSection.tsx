import Link from 'next/link';
import { MapPin, Building, Ruler } from 'lucide-react';

export default function ServicesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-bgGray">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4 text-center">
          Nos Services
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Découvrez notre expertise dans trois domaines clés de la construction et de l&apos;urbanisme
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
              <MapPin className="h-8 w-8 text-blue" />
            </div>
            <h3 className="text-xl font-bold text-navy mb-3">Aménagement Foncier</h3>
            <p className="text-gray-600">
              Planification et régulation des terrains pour des projets durables et conformes aux
              normes urbanistiques.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
              <Ruler className="h-8 w-8 text-blue" />
            </div>
            <h3 className="text-xl font-bold text-navy mb-3">Urbanisme</h3>
            <p className="text-gray-600">
              Conception et développement urbain innovant pour créer des espaces de vie modernes
              et fonctionnels.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-200">
            <div className="bg-blue/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4">
              <Building className="h-8 w-8 text-blue" />
            </div>
            <h3 className="text-xl font-bold text-navy mb-3">Construction &amp; BTP</h3>
            <p className="text-gray-600">
              Réalisation de projets résidentiels, commerciaux et industriels avec une expertise
              reconnue dans le BTP.
            </p>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/services"
            className="inline-block text-blue hover:text-navy font-semibold border-b-2 border-blue hover:border-navy transition-colors duration-200"
          >
            Voir plus de détails →
          </Link>
        </div>
      </div>
    </section>
  );
}
