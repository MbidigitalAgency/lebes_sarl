'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Banner {
  id: string;
  subtitle: string;
  title: string;
  image: string;
  link: string;
  name: string;
}

const banners: Banner[] = [
  {
    id: 'banner1',
    subtitle: 'Creative Template',
    title: 'Welcome to MoGo',
    image: '/images/banner-1.jpg',
    link: '#section-2',
    name: 'Intro',
  },
  {
    id: 'banner2',
    subtitle: 'What We Do',
    title: 'Great MoGo',
    image: '/images/banner-2.jpg',
    link: '#section-4',
    name: 'Work',
  },
  {
    id: 'banner3',
    subtitle: 'Here We Are',
    title: 'We Are MoGo',
    image: '/images/banner-3.jpg',
    link: '#section-6',
    name: 'About',
  },
  {
    id: 'banner4',
    subtitle: 'Our Contacts',
    title: 'Welcome to MoGo',
    image: '/images/banner-4.jpg',
    link: '#main-footer',
    name: 'Contacts',
  },
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (isPlaying) {
      startTimer();
    }
    return () => clearInterval(timerRef.current);
  }, [activeIndex, isPlaying]);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
  };

  const handleBannerChange = (index: number) => {
    setActiveIndex(index);
    clearInterval(timerRef.current);
    if (isPlaying) {
      startTimer();
    }
  };

  return (
    <section id="section-1" className="relative h-[38em] lg:h-[43em] xl:h-[46em] text-white overflow-hidden">
      {/* Slider Container */}
      <div className="relative w-full h-full">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              index === activeIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={banner.image}
                alt={banner.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
            
            {/* MoGo Gradient Overlay */}
            <div 
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, rgba(243,129,129,0.9), rgba(252,227,138,0.9))'
              }}
            />
            
            {/* Content */}
            <div className="relative h-full flex items-center justify-center">
              <div className="text-center px-4">
                <h2 className="font-kaushan text-2xl md:text-3xl lg:text-4xl mb-4">
                  {banner.subtitle}
                </h2>
                <h1 className="font-montserrat font-bold text-4xl md:text-6xl lg:text-7xl leading-tight">
                  {banner.title}
                </h1>
                <div className="w-16 h-0.5 bg-white mx-auto my-8 md:my-10" />
                <Link
                  href={banner.link}
                  className="inline-block px-8 py-3 border-2 border-white text-white uppercase font-montserrat text-sm hover:border-[#e88382] hover:text-[#e88382] transition-all duration-300"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Controls with Progress Bars */}
      <nav className="absolute bottom-8 w-full z-20">
        <div className="w-[90%] lg:w-[70%] mx-auto flex justify-between gap-4">
          {banners.map((banner, index) => (
            <button
              key={banner.id}
              onClick={() => handleBannerChange(index)}
              className="relative flex-1 h-12 overflow-hidden text-left uppercase font-montserrat text-sm text-[#f6eac5] hover:text-white transition-colors duration-300 group"
            >
              {/* Progress Bar Container */}
              <span className="absolute top-0 left-0 h-0.5 w-full bg-[#f6eac5]">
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
                <span className="font-bold text-lg">0{index + 1}</span>{' '}
                <span className="hidden sm:inline">{banner.name}</span>
              </span>
            </button>
          ))}
        </div>
      </nav>
    </section>
  );
}