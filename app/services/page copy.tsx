import { MapPin, Ruler, Building } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: MapPin,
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
    },
    {
      icon: Ruler,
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
    },
    {
      icon: Building,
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
    },
  ];

  return (
    <div className="min-h-screen bg-bgGray py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-navy mb-4">Nos Services</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            LEBES SARL met son expertise au service de vos projets les plus ambitieux dans trois
            domaines clés
          </p>
        </div>

        <div className="space-y-12">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-8">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="bg-blue/10 p-4 rounded-lg flex-shrink-0">
                    <service.icon className="h-10 w-10 text-blue" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-navy mb-3">{service.title}</h2>
                    <p className="text-gray-700 text-lg leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <div className="mt-6 pl-0 md:pl-20">
                  <h3 className="text-xl font-semibold text-navy mb-4">Notre Expertise:</h3>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue mr-3 mt-1">✓</span>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-navy to-blue text-white rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Prêt à démarrer votre projet?</h2>
          <p className="text-xl mb-6 text-white/90">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-navy font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Nous Contacter
          </a>
        </div>
      </div>
    </div>
  );
}
