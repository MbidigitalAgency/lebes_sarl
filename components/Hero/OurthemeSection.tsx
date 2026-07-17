'use client';

import { useEffect, useRef, useState } from 'react';

interface CardProps {
  dataImage: string;
  header: string;
  content: string;
}

const Card = ({ dataImage, header, content }: CardProps) => {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [mouseLeaveDelay, setMouseLeaveDelay] = useState<NodeJS.Timeout | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      setWidth(cardRef.current.offsetWidth);
      setHeight(cardRef.current.offsetHeight);
    }

    return () => {
      if (mouseLeaveDelay) {
        clearTimeout(mouseLeaveDelay);
      }
    };
  }, [mouseLeaveDelay]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left - width / 2;
      const y = e.clientY - rect.top - height / 2;
      setMouseX(x);
      setMouseY(y);
    }
  };

  const handleMouseEnter = () => {
    if (mouseLeaveDelay) {
      clearTimeout(mouseLeaveDelay);
      setMouseLeaveDelay(null);
    }
  };

  const handleMouseLeave = () => {
    const delay = setTimeout(() => {
      setMouseX(0);
      setMouseY(0);
    }, 1000);
    setMouseLeaveDelay(delay);
  };

  const mousePX = width ? mouseX / width : 0;
  const mousePY = height ? mouseY / height : 0;

  const cardStyle = {
    transform: `perspective(800px) rotateY(${mousePX * 30}deg) rotateX(${mousePY * -30}deg)`,
  };

  const cardBgTransform = {
    transform: `translateX(${mousePX * -40}px) translateY(${mousePY * -40}px)`,
  };

  return (
    <div
      ref={cardRef}
      className="group cursor-pointer transition-all duration-300"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="relative w-full h-[320px] bg-gray-800 overflow-hidden rounded-xl shadow-2xl transition-all duration-300 group-hover:shadow-[rgba(255,255,255,0.2)_0_0_40px_5px,_rgba(255,255,255,1)_0_0_0_1px,_rgba(0,0,0,0.66)_0_30px_60px_0,_inset_#333_0_0_0_5px,_inset_white_0_0_0_6px]"
        style={cardStyle}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-all duration-300 opacity-50 group-hover:opacity-80"
          style={{
            ...cardBgTransform,
            backgroundImage: `url(${dataImage})`,
            top: '-20px',
            left: '-20px',
            right: '-20px',
            bottom: '-20px',
            width: 'calc(100% + 40px)',
            height: 'calc(100% + 40px)',
          }}
        />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white z-10 translate-y-2/5 group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-playfair text-4xl font-bold mb-2 drop-shadow-lg">
            {header}
          </h3>
          <p className="text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-md">
            {content}
          </p>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>
    </div>
  );
};

export default function OurthemeSection() {
  const cardsData = [
    {
      image: "/landing/3.jpeg",
      header: "Julien Mbala",
      content: "Assistance Architecte",
      // content: "Architecte principale. Spécialiste en design durable et intégration paysagère.",
    },
    {
      image: "/landing/1.jpeg",
      header: "ESSOUMBIE Marie",
      content: "chef du département de la Comptabilité",
    },
    {
      image: "/landing/5.jpeg",
      header: " Zambo Fouda",
      content: "Architecte ",
      // content: "Ingénieur en Chef avec 25 ans d'expérience. Expert en structures complexes et innovation.",
    },
    {
      image: "/landing/2.jpeg",
      header: "Zoa Ayie",
      content: "Ingenieur d'etude",
    },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("/images/landing/hero/4.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Gradient Overlay - matches your theme */}
        <div className="absolute inset-0 bg-gradient-to-br from-navy/90 via-navy/70 to-blue-500/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
            Notre Équipe
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-blue-500 mx-auto mb-6" />
          <p className="text-lg text-white/90 max-w-2xl mx-auto drop-shadow">
            Des professionnels passionnés à votre service
          </p>
        </div>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {cardsData.map((card, index) => (
            <Card
              key={index}
              dataImage={card.image}
              header={card.header}
              content={card.content}
            />
          ))}
        </div>

        {/* Subtext */}
        <div className="text-center mt-16">
          <p className="text-white/80 italic drop-shadow">
            Passez votre souris sur les cartes pour découvrir notre équipe
          </p>
        </div>
      </div>
    </section>
  );
}