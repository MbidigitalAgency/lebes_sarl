'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

interface Slide {
  id: string;
  subtitle: string;
  title: string;
  description: string;
  image: any; // Using 'any' for imported image
  link: string;
  buttonText: string;
  name: string;
}

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout>();
const slides: Slide[] = [
    {
      id: 'slide1',
      subtitle: 'Expertise & Innovation',
      title: 'Construisons Ensemble un Avenir Solide et Durable',
      description: 'Chez LEBES SARL, nous associons innovation, expertise et rigueur pour concevoir des ouvrages fiables, esthétiques et respectueux de l\'environnement.',
      image: '/images/1.JPG',
      link: '/contact',
      buttonText: 'Parlons de Votre Projet',
      name: 'Intro',
    },
    {
      id: 'slide2',
      subtitle: 'Bâtiment & Génie Civil',
      title: 'Des Réalisations qui Façonnent le Territoire',
      description: 'De la conception à la réalisation, nous accompagnons vos projets avec professionnalisme et engagement pour des résultats à la hauteur de vos ambitions.',
      image: '/images/2.JPG',
      link: '/services',
      buttonText: 'Nos Services',
      name: 'Services',
    },
    {
      id: 'slide3',
      subtitle: 'Qualité & Sécurité',
      title: 'L\'Excellence dans Chaque Détail',
      description: 'Notre engagement : des normes de qualité et de sécurité rigoureuses pour des ouvrages durables et conformes aux plus hautes exigences.',
      image: '/images/3.JPG',
      link: '/projets',
      buttonText: 'Voir Nos Projets',
      name: 'Projets',
    },
    {
      id: 'slide4',
      subtitle: 'Contactez-Nous',
      title: 'Donnez Vie à Vos Projets',
      description: 'Une idée, un projet ? Notre équipe est à votre écoute pour transformer vos visions en réalité.',
      image: '/images/4.jpeg',
      link: '/contact',
      buttonText: 'Nous Contacter',
      name: 'Contact',
    },
  ];

  useEffect(() => {
    if (isPlaying) {
      startTimer();
    }
    return () => clearInterval(timerRef.current);
  }, [activeIndex, isPlaying]);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
  };

  const handleSlideChange = (index: number) => {
    setActiveIndex(index);
    clearInterval(timerRef.current);
    if (isPlaying) {
      startTimer();
    }
  };

  return (
    <section className="relative h-screen w-full text-white overflow-hidden">
      {/* Slider Container */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black/60" />
            
            {/* Gradient Overlay - Your original palette */}
            <div className="absolute inset-0 bg-gradient-to-br from-navy/70 via-transparent to-blue/70" />
            
            {/* Content */}
            <div className="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl text-center">
                {/* Subtitle with Kaushan font if available */}
                <h2 className="font-kaushan text-2xl md:text-3xl lg:text-4xl mb-4 text-[#fce38a]">
                  {slide.subtitle}
                </h2>
                
                {/* Main Title */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  {slide.title}
                </h1>

                {/* Description */}
                <p className="text-sm sm:text-base md:text-lg text-white/80 mb-8 max-w-3xl mx-auto">
                  {slide.description}
                </p>

              {/* CTA Button */}
<Link
  href={slide.link}
  className="group relative inline-flex items-center gap-2 bg-gradient-to-r from-sky-400 to-blue-500 text-white font-semibold px-8 py-4 rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/30 hover:scale-105 text-sm sm:text-base"
>
  <span className="relative z-10">{slide.buttonText}</span>
  <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
  <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
</Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MoGo-style Controls with Progress Bars */}
      <nav className="absolute bottom-8 w-full z-20">
        <div className="w-[90%] lg:w-[70%] mx-auto flex justify-between gap-2 sm:gap-4">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              onClick={() => handleSlideChange(index)}
              className="relative flex-1 h-12 overflow-hidden text-left uppercase font-montserrat text-xs sm:text-sm text-[#f6eac5] hover:text-white transition-colors duration-300 group"
            >
              {/* Progress Bar Container */}
              <span className="absolute top-0 left-0 h-0.5 w-full bg-white/30">
                {/* Progress Fill */}
                <span 
                  className={`absolute h-full bg-white transition-all duration-[5000ms] ease-linear ${
                    index === activeIndex ? 'w-full' : 'w-0'
                  }`}
                  style={{
                    transition: index === activeIndex ? 'width 5000ms linear' : 'none'
                  }}
                />
              </span>
              
              {/* Label */}
              <span className="absolute bottom-2 left-0">
                <span className="font-bold text-base sm:text-lg">0{index + 1}</span>{' '}
                <span className="hidden sm:inline">{slide.name}</span>
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* Optional: Pause/Play button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute bottom-8 right-8 z-20 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
          </svg>
        )}
      </button>
    </section>
  );
}