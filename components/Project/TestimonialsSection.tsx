'use client';

import { useEffect, useCallback, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import SectionHeader from '@/components/ui/SectionHeader';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Juliet Elliott',
    role: 'Cyclist',
    quote: '"Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Donec id elit non mi porta gravida at eget metus."',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Katie Kookaburra',
    role: 'Cyclist',
    quote: '"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed posuere consectetur est at lobortis. Nullam id dolor id nibh ultricies vehicula ut id elit."',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Alison Tetrick',
    role: 'Cyclist',
    quote: '"Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Aenean eu leo quam. Pellentesque ornare sem lacinia quam."',
    avatar: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'Taylor Rider',
    role: 'Cyclist',
    quote: '"Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis."',
    avatar: 'https://i.pravatar.cc/400?img=32',
  },
  {
    name: 'Morgan Gravel',
    role: 'Cyclist',
    quote: '"Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus."',
    avatar: 'https://i.pravatar.cc/400?img=47',
  },
];

export default function TestimonialsSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: 'center',
      skipSnaps: false,
      containScroll: 'trimSnaps',
    },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index);
    },
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-800 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          subtitle="Témoignages"
          title="Ce que disent nos clients"
          description="La satisfaction de nos partenaires est notre plus belle récompense"
          light={true}
          centered
        />

        {/* Embla Carousel */}
        <div className="mt-16">
          <div className="embla overflow-hidden" ref={emblaRef}>
            <div className="embla__container flex gap-4 will-change-transform">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`embla__slide flex-[0_0_85%] min-w-0 sm:flex-[0_0_48%] lg:flex-[0_0_32%] flex justify-center transition-opacity duration-300 ${
                    index === selectedIndex ? 'is-selected' : ''
                  }`}
                >
                  <article
                    className={`card w-full bg-white/5 rounded-2xl shadow-2xl p-8 text-white transform transition-all duration-500 ${
                      index === selectedIndex
                        ? 'scale-105 opacity-100 bg-white/15 saturate-100'
                        : 'scale-95 opacity-40 saturate-50'
                    }`}
                  >
                    <div className="avatar w-28 h-28 rounded-full overflow-hidden mb-4 mx-auto shadow-2xl">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="quote text-center leading-relaxed">{testimonial.quote}</p>
                    <p className="cite text-center mt-4 text-sm text-white/45">
                      - {testimonial.name}, {testimonial.role}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="embla__controls flex items-center justify-center gap-4 mt-8">
            <button
              className="embla__btn w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:border-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="embla__dots flex items-center gap-2" role="tablist">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`embla__dot w-2 h-2 rounded-full transition-all duration-300 ${
                    index === selectedIndex
                      ? 'bg-white scale-150'
                      : 'bg-white/25 hover:bg-white/50'
                  }`}
                  onClick={() => scrollTo(index)}
                  role="tab"
                  aria-label={`Go to testimonial ${index + 1}`}
                  aria-selected={index === selectedIndex}
                />
              ))}
            </div>

            <button
              className="embla__btn w-11 h-11 rounded-full border border-white/25 flex items-center justify-center hover:border-white/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white/50"
              onClick={scrollNext}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Screen reader status */}
          <p className="sr-only" role="status" aria-live="polite">
            Testimonial {selectedIndex + 1} of {testimonials.length}
          </p>
        </div>
      </div>
    </section>
  );
}