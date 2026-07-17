import Image from 'next/image';
import aboutImg from '@/public/images/landing/hero/10.jpg';

export default function AboutSection() {
  return (
    <section className="bg-navy/5 py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center gap-10">
        {/* Image side */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="relative w-72 h-80 md:w-80 md:h-96 clip-hexagon overflow-hidden shadow-lg">
            <Image
              src={aboutImg}
              alt="Equipe LEBES SARL"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Text side */}
        <div className="w-full md:w-1/2">
          <p className="text-sm font-semibold text-yellow-400 tracking-[0.2em] uppercase mb-2">
            À Propos De Nous
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-navy mb-4">
            Transformer des espaces créant
            <br />
            des souvenirs
          </h2>

          <p className="text-sm sm:text-base text-gray-700 mb-6">
            LEBES SARL est une entreprise de référence dans le domaine de la
            construction au Cameroun. Nous réunissons des équipes qualifiées
            pour concevoir et réaliser des projets modernes, durables et adaptés
            aux besoins de nos clients.
          </p>

          {/* Mission */}
          <div className="mb-4">
            <div className="flex items-start gap-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-yellow-400" />
              <div>
                <h3 className="font-semibold text-navy text-sm sm:text-base">
                  Notre Mission
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Concevoir et bâtir des structures fonctionnelles, esthétiques
                  et sécurisées, en respectant les exigences des clients et les
                  normes environnementales.
                </p>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div>
            <div className="flex items-start gap-3">
              <span className="mt-1 h-6 w-6 rounded-full bg-yellow-400" />
              <div>
                <h3 className="font-semibold text-navy text-sm sm:text-base">
                  Notre Vision
                </h3>
                <p className="text-xs sm:text-sm text-gray-600">
                  Offrir des solutions de construction innovantes et optimisées,
                  en garantissant la fiabilité, la maîtrise des coûts et la
                  satisfaction durable de nos partenaires.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}