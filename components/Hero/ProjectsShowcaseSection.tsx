"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef } from 'react';

const projects = [
  {
    title: "Résidence Premium",
    location: "Yaoundé",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
  },
  {
    title: "Complexe Commercial",
    location: "Douala",
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
  },
  {
    title: "Tour Administrative",
    location: "Yaoundé",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
  },
  {
    title: "Centre Hospitalier",
    location: "Douala",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
  },
  {
    title: "École Internationale",
    location: "Yaoundé",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&q=80",
  },
  {
    title: "Résidence de Luxe",
    location: "Kribi",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
  },
  {
    title: "Immeuble de Bureaux",
    location: "Douala",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80",
  },
  {
    title: "Centre Commercial",
    location: "Yaoundé",
    image: "https://images.unsplash.com/photo-1519567770579-c2fc5436bcf1?w=600&q=80",
  },
];

export default function ProjectsShowcaseSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      const newScrollLeft = direction === 'left' 
        ? scrollRef.current.scrollLeft - scrollAmount 
        : scrollRef.current.scrollLeft + scrollAmount;
      
      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });

      setTimeout(() => {
        if (scrollRef.current) {
          setShowLeftArrow(scrollRef.current.scrollLeft > 0);
          setShowRightArrow(
            scrollRef.current.scrollLeft < 
            scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
          );
        }
      }, 300);
    }
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      setShowLeftArrow(scrollRef.current.scrollLeft > 0);
      setShowRightArrow(
        scrollRef.current.scrollLeft < 
        scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      );
    }
  };

  return (
    <section className="relative py-24 bg-gradient-to-b from-navy to-blue-900 overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Floating Orbs */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-sky-400/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-navy/50" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium tracking-wider">
              NOS RÉALISATIONS
            </span>
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-pulse" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Des Projets Qui Parlent d'Eux-Mêmes
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto">
            Découvrez une sélection de nos réalisations les plus remarquables, 
            chacune témoignant de notre engagement envers l'excellence.
          </p>
        </div>

        {/* Scrolling Projects Container */}
        <div className="relative group">
          {/* Left Arrow */}
          {showLeftArrow && (
            <button
              onClick={() => scroll('left')}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm text-navy rounded-full p-3 shadow-xl hover:bg-sky-500 hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
              aria-label="Voir précédent"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Right Arrow */}
          {showRightArrow && (
            <button
              onClick={() => scroll('right')}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm text-navy rounded-full p-3 shadow-xl hover:bg-sky-500 hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100"
              aria-label="Voir suivant"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Scrollable Container - Exactly the same styling as the original */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex-none w-[350px] snap-start group"
              >
                {/* Exactly the same card styling as the original */}
                <div className="group relative h-64 rounded-2xl overflow-hidden cursor-pointer">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="text-white font-bold text-lg">{project.title}</h4>
                    <p className="text-white/80 text-sm">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {projects.slice(0, 6).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                if (scrollRef.current) {
                  scrollRef.current.scrollTo({
                    left: index * 380,
                    behavior: 'smooth'
                  });
                }
              }}
              className="group/dot"
            >
              <div className="w-2 h-2 bg-white/40 rounded-full group-hover/dot:bg-sky-400 transition-all duration-300 group-hover/dot:scale-150" />
            </button>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-12">
          <Link
            href="/projets"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105 transition-all duration-300 group"
          >
            <span>Tous nos projets</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Trust Badges - Same styling */}
        <div className="flex flex-wrap justify-center items-center gap-8 mt-16 pt-8 border-t border-white/10">
          <div className="text-white/40 text-sm tracking-wider">CERTIFIÉ ISO 9001</div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="text-white/40 text-sm tracking-wider">QUALIBAT</div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="text-white/40 text-sm tracking-wider">OPQIBI</div>
          <div className="w-1 h-1 bg-white/20 rounded-full" />
          <div className="text-white/40 text-sm tracking-wider">MINTP</div>
        </div>
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}