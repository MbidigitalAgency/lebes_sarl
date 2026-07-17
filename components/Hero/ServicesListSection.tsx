"use client";
import Link from "next/link";
import Image from "next/image";

const services = [
  {
    title: "Maîtrise d'ŒUVRE",
    description:
      "En tant que maîtres d'œuvre, nous avons la responsabilité globale de coordonner toutes les étapes de votre projet de construction, de la conception à la livraison.",
    image:
      "/images/landing/hero/5.jpeg",
  },
  {
    title: "Économie de Construction",
    description:
      "Lors de nos interventions en économie de construction, nous optimisons les coûts et le budget de votre projet tout en maintenant les plus hauts standards de qualité.",
    image:
      "/images/landing/hero/8.jpeg",
  },
  {
    title: "La Réalisation des projets",
    description:
      "La réalisation de vos projets est notre mission principale. Nous nous engageons à livrer des ouvrages de qualité, dans les délais et budgets convenus.",
    image:
      "/images/landing/hero/10.JPG",
  },
];

export default function ServicesListSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image with Subtle Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/4.jpg")',
          // backgroundImage: 'url("https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Light Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-white/80 to-blue-50/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start md:gap-16 mb-14">
          <div className="md:w-1/2">
            <p className="text-[#2E6FD4] font-semibold tracking-widest text-sm mb-3 flex items-center gap-2">
              <span className="w-6 h-px bg-[#2E6FD4] inline-block" />
              Nos Services
              <span className="w-6 h-px bg-[#2E6FD4] inline-block" />
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B3A6B] leading-snug">
              Façonner l&apos;excellence pour des résultats remarquables
            </h2>
          </div>
          <div className="md:w-1/2 mt-4 md:mt-2">
            <p className="text-gray-700 leading-relaxed">
              Dans un monde en constante évolution, notre engagement à cultiver
              l&apos;excellence nous permet de dépasser les attentes et de
              livrer des résultats exceptionnels. Chaque projet est une
              opportunité de créer quelque chose d&apos;unique, marquant ainsi
              l&apos;esprit de ceux qui en bénéficient.
            </p>
          </div>
        </div>

        {/* Services List */}
        <div className="flex flex-col gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-center gap-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/50"
            >
              {/* Image */}
              <div className="w-full sm:w-48 h-36 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 shadow-md">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80";
                  }}
                />
              </div>

              {/* Content */}
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-bold text-[#1B3A6B] mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                  {service.description}
                </p>
              </div>

              {/* Button */}
              <div className="flex-shrink-0">
                <Link
                  href="/services"
                  className="border border-[#1B3A6B] text-[#1B3A6B] text-sm px-5 py-2 rounded hover:bg-[#1B3A6B] hover:text-white transition-colors whitespace-nowrap"
                >
                  voir plus +
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="bg-[#2E6FD4] text-white px-8 py-3 rounded font-semibold hover:bg-[#1B3A6B] transition-colors shadow-lg hover:shadow-xl inline-block"
          >
            Voir Plus
          </Link>
        </div>
      </div>
    </section>
  );
}