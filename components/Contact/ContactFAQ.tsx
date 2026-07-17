'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const faqs = [
  {
    question: 'Comment obtenir un devis pour mon projet?',
    answer: 'Vous pouvez nous contacter via le formulaire ci-dessus, par téléphone ou par email. Nous vous répondrons sous 24h pour discuter de votre projet et établir un devis personnalisé et gratuit.',
  },
  {
    question: 'Quels sont vos délais de réalisation?',
    answer: 'Les délais varient selon la complexité et l\'ampleur du projet. En moyenne, comptez 3-6 mois pour un projet résidentiel et 6-12 mois pour un projet commercial ou d\'infrastructure. Nous vous fournissons un calendrier détaillé avant le début des travaux.',
  },
  {
    question: 'Travaillez-vous sur tout le Cameroun?',
    answer: 'Oui, nous intervenons dans tout le Cameroun. Nous avons réalisé des projets à Yaoundé, Douala, Kribi, Batie et dans plusieurs autres villes. Notre équipe est mobile et habituée à travailler sur tout le territoire.',
  },
  {
    question: 'Comment suivre l\'avancement de mon projet?',
    answer: 'Nous vous attribuons un chef de projet dédié qui vous tiendra informé à chaque étape. Vous recevrez des rapports réguliers, des photos du chantier et serez invité à des réunions de suivi. Un espace client en ligne est également disponible.',
  },
  {
    question: 'Proposez-vous des garanties?',
    answer: 'Absolument. Tous nos travaux sont couverts par une garantie décennale et une assurance responsabilité civile professionnelle. Nous nous engageons sur la qualité et la conformité de nos réalisations.',
  },
  {
    question: 'Quels types de projets réalisez-vous?',
    answer: 'Nous réalisons tous types de projets : résidentiels (maisons individuelles, immeubles), commerciaux (bureaux, centres commerciaux), industriels (entrepôts, usines) et d\'infrastructure publique (écoles, marchés, routes).',
  },
];

export default function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Questions Fréquentes"
          title="FAQ"
          description="Trouvez rapidement des réponses à vos questions"
          centered
        />

        <div className="mt-12 space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-navy">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-sky-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 pt-0 text-gray-600 border-t border-gray-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}