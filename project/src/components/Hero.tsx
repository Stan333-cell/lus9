import React from 'react';
import { Play, ArrowDown, Shield, Award, Star } from 'lucide-react';

const Hero = () => {
  const handleBookNow = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      // Trigger toast notification
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  const scrollToGallery = () => {
    const gallery = document.querySelector('#gallery');
    if (gallery) {
      gallery.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          {/* TODO: Replace with actual hero video */}
          <source src="videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <h1 className="font-poppins font-bold text-5xl md:text-7xl mb-6 animate-fade-in">
          Bring Back the 
          <span className="text-primary block">Showroom Shine</span>
        </h1>
        
        <p className="font-inter text-lg md:text-xl text-text-muted mb-8 max-w-2xl mx-auto animate-slide-up">
          Premium car detailing that protects, restores, and makes your ride feel brand new.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
          <button
            onClick={handleBookNow}
            className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-8 py-4 rounded-lg transition-all duration-300 hover:shadow-gold-lg hover:scale-105"
          >
            Book Your Detailing Today
          </button>
          
          <button
            onClick={scrollToGallery}
            className="border-2 border-white text-white hover:bg-white hover:text-background font-poppins font-semibold px-8 py-4 rounded-lg transition-all duration-300 flex items-center"
          >
            <Play className="w-5 h-5 mr-2" />
            See Our Work
          </button>
        </div>
      </div>

      </section>
  );
};

export default Hero;