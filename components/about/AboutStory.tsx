'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';

export default function AboutStory() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <SectionHeader
              subtitle="Notre Histoire"
              title="Plus de 20 Ans d'Excellence"
              description="Fondée en 1998, LEBES SARL s'est imposée comme un acteur majeur du BTP et de l'aménagement foncier au Cameroun."
              centered={false}
            />
            <div className="space-y-4 text-gray-600 mt-6">
              <p>
                Depuis notre création, nous avons réalisé plus de 100 projets à travers le Cameroun, 
                allant de la construction résidentielle aux grandes infrastructures publiques. Notre 
                engagement envers la qualité et notre expertise technique nous ont valu la confiance 
                des plus grandes institutions.
              </p>
              <p>
                Basés à Yaoundé, nous intervenons sur tout le territoire national, apportant notre 
                savoir-faire et notre rigueur à chaque projet, quel que soit son envergure.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80"
              alt="Notre histoire"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}