import { Phone, Mail, MapPin, Globe, Users } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Phone,
      title: 'Téléphone',
      value: '+237-677 14 23 73',
      href: 'tel:+237677142373',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'lebesarl2000@yahoo.fr',
      href: 'mailto:lebesarl2000@yahoo.fr',
    },
    {
      icon: MapPin,
      title: 'Adresse',
      value: 'Montée Anne-Rouge, Immeuble MOABI Voyages, Yaoundé, Cameroun',
      href: null,
    },
    {
      icon: Globe,
      title: 'Site Web',
      value: 'www.lebes.cm',
      href: 'http://www.lebes.cm',
    },
  ];

  const partners = [
    { name: 'SINOMACH', type: 'Partenaire Industriel' },
    { name: 'Aéroports du Cameroun (ADC)', type: 'Client Institutionnel' },
    { name: 'UCAC', type: 'Secteur Éducatif' },
    { name: 'Agence Française de Développement (AFD)', type: 'Organisation Internationale' },
    { name: 'UN Economic Commission for Africa', type: 'Organisation Internationale' },
    { name: 'ESCAM SCI', type: 'Partenaire Commercial' },
  ];

  return (
    <div className="min-h-screen bg-bgGray py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-navy mb-4">Contactez-Nous</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            N'hésitez pas à nous contacter pour toute demande d'information ou pour discuter de
            votre projet
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {contactInfo.map((info, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-blue/10 p-3 rounded-lg flex-shrink-0">
                  <info.icon className="h-6 w-6 text-blue" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-navy mb-2">{info.title}</h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-gray-700 hover:text-blue transition-colors duration-200"
                      target={info.icon === Globe ? '_blank' : undefined}
                      rel={info.icon === Globe ? 'noopener noreferrer' : undefined}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-700">{info.value}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-navy to-blue rounded-lg p-8 text-white mb-16">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Horaires d'Ouverture</h2>
            <div className="space-y-2 text-lg">
              <p>Lundi - Vendredi: 8h00 - 17h00</p>
              <p>Samedi: 9h00 - 13h00</p>
              <p className="text-white/80">Dimanche: Fermé</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex items-center justify-center mb-8">
            <Users className="h-8 w-8 text-blue mr-3" />
            <h2 className="text-3xl font-bold text-navy">Nos Partenaires</h2>
          </div>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            LEBES SARL travaille en collaboration avec des organisations de premier plan pour
            garantir l'excellence dans tous nos projets
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-6 hover:border-blue hover:shadow-md transition-all duration-200"
              >
                <h3 className="text-lg font-bold text-navy mb-2">{partner.name}</h3>
                <p className="text-sm text-gray-600">{partner.type}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 bg-bgGray rounded-lg p-8 text-center border-2 border-blue/20">
          <h2 className="text-2xl font-bold text-navy mb-4">
            Vous avez un projet en tête?
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Notre équipe d'experts est prête à vous accompagner dans la réalisation de vos projets
            d'aménagement foncier, d'urbanisme et de construction.
          </p>
          <a
            href="mailto:lebesarl2000@yahoo.fr"
            className="inline-block bg-blue hover:bg-navy text-white font-semibold px-8 py-4 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Envoyez-nous un Email
          </a>
        </div>
      </div>
    </div>
  );
}
