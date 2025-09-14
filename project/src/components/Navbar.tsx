import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Acasă', href: '#home' },
    { name: 'Servicii', href: '#services' },
    { name: 'Prețuri', href: '#pricing' },
    { name: 'Galerie', href: '#gallery' },
    { name: 'Despre Noi', href: '#about' },
    { name: 'Recenzii', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleCall = () => {
    window.location.href = 'tel:+40721930111';
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-background/95 backdrop-blur-md shadow-lg' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/318017642_124786043762935_6930792783421757026_n.jpg" 
              alt="LUS Detailing Logo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-text-muted hover:text-primary transition-colors duration-200 font-inter font-medium"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Desktop CTA & Phone */}
          <div className="hidden lg:flex items-center space-x-4">
            <a 
              href="tel:+40721930111" 
              className="flex items-center text-text-muted hover:text-primary transition-colors duration-200"
            >
              <Phone className="w-4 h-4 mr-2" />
              0721 930 111
            </a>
            <button
              onClick={handleCall}
              className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 py-3 rounded-lg transition-all duration-200 hover:shadow-gold"
            >
              Rezervă Acum
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-text-muted hover:text-primary transition-colors duration-200"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-background/95 backdrop-blur-md border-t border-gray-800">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-text-muted hover:text-primary transition-colors duration-200 font-inter font-medium"
                >
                  {link.name}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-800">
                <a 
                  href="tel:+40721930111" 
                  className="flex items-center text-text-muted hover:text-primary transition-colors duration-200 mb-4"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  0721 930 111
                </a>
                <button
                  onClick={handleCall}
                  className="w-full bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-6 py-3 rounded-lg transition-all duration-200"
                >
                  Rezervă Acum
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;