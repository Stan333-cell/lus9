import React from 'react';
import { Car, Sparkles, Shield, Wrench, Zap, Palette } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Car,
      title: 'DETAILING AUTO',
      subtitle: 'Exterior & Interior',
      description: 'Spălare profesională, degresare, aplicare ceară de protecție',
      image: 'images/detailing.jpg',
    },
    {
      icon: Shield,
      title: 'PROTECȚIE CERAMICĂ',
      subtitle: 'Coating Premium',
      description: 'Protecție CARLEXX certificată, durabilitate 2-5 ani',
      image: 'images/ceramic.jpg',
    },
    {
      icon: Sparkles,
      title: 'POLISH AUTO',
      subtitle: 'Corecție Lac & Luciu',
      description: 'Polish profesional pentru eliminarea zgârieturilor fine și redarea luciului original al vopselei',
      image: 'images/polish.jpg',
    },
    {
      icon: Palette,
      title: 'RECONDIȚIONARE FARURI',
      subtitle: 'Protecție & Claritate',
      description: 'Polish în 1–3 pași pentru eliminarea zgârieturilor și oxidării',
      image: 'images/faruri.jpg',
    },
    {
      icon: Wrench,
      title: 'RETAPIȚARE PLAFOANE',
      subtitle: 'Interior Premium',
      description: 'Recondiționare plafon cu materiale de calitate superioară',
      image: 'images/plafon.jpg',
    },
    {
      icon: Zap,
      title: 'STELUTE',
      subtitle: 'Iluminare Ambient',
      description: 'Instalare steluțe LED pentru un efect premium de tip “sky roof”',
      image: 'images/stelute.jpg',
    },
  ];

  const handleBookService = (serviceName: string) => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: `Numărul de telefon a fost copiat pentru ${serviceName}!` } 
      }));
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-background to-dark-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
            Serviciile <span className="text-primary">Noastre</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-2xl mx-auto">
            Oferim servicii complete de detailing auto pentru a-ți restabili mașina la standardele unui showroom
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div 
                key={index} 
                className="relative h-64 md:h-72 rounded-2xl overflow-hidden group cursor-pointer shadow-dark hover:shadow-gold-lg transition-all duration-500 hover:scale-105"
                onClick={() => handleBookService(service.title)}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Dark Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/70 group-hover:via-black/30 group-hover:to-black/10 transition-all duration-500"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  {/* Icon */}
                  <div className="mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/20 backdrop-blur-sm rounded-full">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                  </div>

                  {/* Title */}
                  <div className="mb-2">
                    <h3 className="font-poppins font-bold text-2xl md:text-3xl text-white leading-tight">
                      {service.title}
                    </h3>
                    <p className="font-poppins font-medium text-primary text-lg">
                      {service.subtitle}
                    </p>
                  </div>

                  {/* Description - Shows on hover */}
                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                    <p className="font-inter text-text-muted text-sm leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <div className="inline-flex items-center text-primary font-inter font-medium text-sm">
                      Află Mai Multe
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;