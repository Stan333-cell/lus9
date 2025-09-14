import React from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';

const Footer = () => {
  const handleBooking = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contact" className="bg-dark-card border-t border-gray-800">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <img 
              src="/318017642_124786043762935_6930792783421757026_n.jpg" 
              alt="LUS Detailing Logo" 
              className="h-16 w-auto mb-6"
            />
            <p className="font-inter text-text-muted mb-6 leading-relaxed">
              LUS Detailing - experți în detailing auto premium în Suceava. 
              Aducem înapoi strălucirea showroom-ului cu servicii profesionale 
              și produse de înaltă calitate.
            </p>
            
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-text-muted hover:text-primary transition-colors duration-200">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-text-muted hover:text-primary transition-colors duration-200">
                <Facebook className="w-6 h-6" />
              </a>
            </div>

            <button
              onClick={handleBooking}
              className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 py-3 rounded-lg transition-all duration-200"
            >
              Rezervă Acum
            </button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-poppins font-semibold text-white text-lg mb-6">
              Link-uri Rapide
            </h3>
            <ul className="space-y-3">
              {[
                { name: 'Servicii', href: '#services' },
                { name: 'Prețuri', href: '#pricing' },
                { name: 'Galerie', href: '#gallery' },
                { name: 'Despre Noi', href: '#about' },
                { name: 'Recenzii', href: '#reviews' },
              ].map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-text-muted hover:text-primary transition-colors duration-200 font-inter"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-poppins font-semibold text-white text-lg mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <span className="font-inter text-text-muted">
                  Suceava, România
                </span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <a 
                  href="tel:+40721930111" 
                  className="font-inter text-text-muted hover:text-primary transition-colors duration-200"
                >
                  0721 930 111
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <a 
                  href="mailto:contact@lusdetailing.ro" 
                  className="font-inter text-text-muted hover:text-primary transition-colors duration-200"
                >
                  contact@lusdetailing.ro
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                <div className="font-inter text-text-muted">
                  <div>Luni - Sâmbătă: 8:00 - 18:00</div>
                  <div>Duminică: Închis</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="font-inter text-text-muted text-sm mb-4 md:mb-0">
              © 2024 LUS Detailing. Toate drepturile rezervate.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="font-inter text-text-muted hover:text-primary text-sm transition-colors duration-200">
                Termeni și Condiții
              </a>
              <a href="#" className="font-inter text-text-muted hover:text-primary text-sm transition-colors duration-200">
                Politica de Confidențialitate
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;