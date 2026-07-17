'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Accueil', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Projets', href: '/projets' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  // Check if a nav item is active (for gradient underline)
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname?.startsWith(href) || false;
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 py-2 sm:py-3 md:py-4 transition-all duration-500`}
      style={{
        background: isScrolled 
          ? 'rgba(173, 216, 230, 0.15)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(100px)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(100px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(0, 0, 0, 0.1)' : 'none',
      }}
    >
      <div className="w-[90%] lg:w-[70%] mx-auto flex justify-between items-center">
        {/* Logo - Responsive sizing */}
        <Link href="/" className="relative w-32 h-14 sm:w-40 sm:h-16 md:w-44 md:h-18 lg:w-48 lg:h-20">
          <Image
            src="/images/logo.png"
            alt="LEBES SARL"
            fill
            className="object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block">
          <ul className="flex space-x-8 items-center">
            {navItems.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`relative font-montserrat text-sm uppercase pb-3 transition-all duration-300 
                    hover:drop-shadow-lg ${
                    isScrolled
                      ? 'text-gray-900 font-medium hover:text-black' 
                      : 'text-white hover:text-white'
                    } ${isActive(item.href) ? 'active-nav-item' : ''}`}
                >
                  {item.name}
                  {/* Gradient underline for active route */}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-sky-400 to-blue-500 rounded-full" />
                  )}
                </Link>
              </li>
            ))}
         <li>
  <Link
    href="/contact"
    className={`group relative inline-flex items-center gap-2 font-semibold px-6 py-2 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 ${
      isScrolled
        ? 'bg-gradient-to-r from-sky-400 to-blue-500 text-white hover:shadow-2xl hover:shadow-blue-500/30'
        : 'bg-white/10 backdrop-blur-sm border border-white/30 text-white hover:bg-gradient-to-r hover:from-sky-400 hover:to-blue-500 hover:border-transparent hover:shadow-2xl hover:shadow-blue-500/30'
    }`}
  >
    <span className="relative z-10">Contact Us</span>
    <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
    <div className="absolute inset-0 bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
  </Link>
</li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={`lg:hidden transition-colors duration-300 drop-shadow-md ${
            isScrolled ? 'text-gray-900' : 'text-white'
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div 
          className="lg:hidden mt-2 py-4"
          style={{
            background: isScrolled 
              ? 'rgba(173, 216, 230, 0.2)'
              : 'rgba(0, 0, 0, 0.2)',
            backdropFilter: 'blur(100px)',
            WebkitBackdropFilter: 'blur(100px)',
          }}
        >
          <div className="w-[90%] mx-auto">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`relative block py-2 transition-colors duration-200 drop-shadow-md ${
                  isScrolled
                    ? 'text-gray-900 hover:text-black' 
                    : 'text-white hover:text-white'
                } ${isActive(item.href) ? 'font-semibold' : ''}`}
              >
                {item.name}
                {/* Small indicator for active on mobile */}
                {isActive(item.href) && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-gradient-to-b from-sky-400 to-blue-500 rounded-full" />
                )}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={`inline-block mt-3 px-6 py-2 rounded-full transition-all duration-300 hover:shadow-lg ${
                isScrolled
                  ? 'bg-sky-400 text-white border border-sky-500 hover:bg-sky-500 hover:shadow-sky-400/50'
                  : 'bg-sky-400/20 backdrop-blur-xl text-white border border-sky-400/30 hover:bg-sky-500 hover:border-sky-500 hover:text-white hover:shadow-lg hover:shadow-sky-400/30'
              }`}
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}

      {/* Add custom CSS for drop shadow on hover */}
      <style jsx>{`
        .hover\\:drop-shadow-lg:hover {
          filter: drop-shadow(0 10px 8px rgb(0 0 0 / 0.04)) drop-shadow(0 4px 3px rgb(0 0 0 / 0.1));
        }
      `}</style>
    </header>
  );
}