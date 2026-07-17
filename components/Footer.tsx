import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Services', href: '#services' },
    { name: 'Projets', href: '#projets' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative text-white overflow-hidden">
      {/* Hero Gradient - Exactly like your hero section */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy/70 via-transparent to-blue/70" />
      
      {/* Dark Overlay - matching hero's black/60 */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Subtle Background Pattern */}
      <div 
        className="absolute inset-0 opacity-10 mix-blend-overlay"
        style={{
          // backgroundImage: 'url("https://images.pexels.com/photos/159306/construction-site-build-construction-work-159306.jpeg?auto=compress&cs=tinysrgb&w=1920")',
          backgroundImage: 'url("/images/1.JPG")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-white">
              LEBES SARL
            </h3>
            <p className="text-white/80 text-sm leading-relaxed">
              Construire l'Avenir, Ensemble, Avec Excellence. 
              Votre partenaire de confiance pour tous vos projets de construction 
              et d'aménagement au Cameroun.
            </p>
            <div className="flex space-x-4 pt-2">
              {/* Social Media Icons */}
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer border border-white/20">
                <span className="text-white text-sm">f</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer border border-white/20">
                <span className="text-white text-sm">in</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer border border-white/20">
                <span className="text-white text-sm">ig</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 relative inline-block text-white">
              Liens Rapides
              <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-white/60 rounded-full" />
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors duration-300 text-sm flex items-center group"
                  >
                    <span className="w-1 h-1 bg-white rounded-full mr-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 relative inline-block text-white">
              Contact
              <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-white/60 rounded-full" />
            </h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3 text-white/80 text-sm group hover:text-white transition-colors">
                <Phone className="h-4 w-4 mt-0.5 text-white flex-shrink-0" />
                <span>+237 677 14 23 73</span>
              </div>
              <div className="flex items-start space-x-3 text-white/80 text-sm group hover:text-white transition-colors">
                <Mail className="h-4 w-4 mt-0.5 text-white flex-shrink-0" />
                <span className="break-all">lebesarl2000@yahoo.fr</span>
              </div>
              <div className="flex items-start space-x-3 text-white/80 text-sm group hover:text-white transition-colors">
                <MapPin className="h-4 w-4 mt-0.5 text-white flex-shrink-0" />
                <span>
                  Montée Anne-Rouge<br />
                  Immeuble MOABI Voyages<br />
                  Yaoundé, Cameroun
                </span>
              </div>
            </div>
          </div>

          {/* Hours & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4 relative inline-block text-white">
              Horaires
              <span className="absolute -bottom-1 left-0 w-12 h-0.5 bg-white/60 rounded-full" />
            </h4>
            <div className="space-y-2 text-white/80 text-sm">
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-white" />
                <span>Lun - Ven: 8h00 - 18h00</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-white" />
                <span>Sam: 9h00 - 13h00</span>
              </div>
              <div className="mt-4">
                <p className="text-white/60 text-xs mb-2">
                  Inscrivez-vous à notre newsletter
                </p>
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Votre email"
                    className="flex-1 px-3 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-lg text-white text-sm placeholder-white/50 focus:outline-none focus:border-white"
                  />
                  <button className="px-4 py-2 bg-blue hover:bg-blue/90 text-white text-sm rounded-r-lg transition-all duration-300">
                    OK
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-white/60 text-sm">
          <p>&copy; {currentYear} LEBES SARL. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/mentions-legales" className="hover:text-white transition-colors">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="hover:text-white transition-colors">
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}