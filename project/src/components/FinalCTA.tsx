import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';

const FinalCTA = () => {
  const handleGetStarted = () => {
    if (window.innerWidth <= 768) {
      window.location.href = 'tel:+40721930111';
    } else {
      navigator.clipboard.writeText('0721 930 111');
      window.dispatchEvent(new CustomEvent('showToast', { 
        detail: { message: 'Numărul de telefon a fost copiat!' } 
      }));
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-poppins font-bold text-3xl md:text-4xl mb-4 text-white">
            Pregătit să Îți Transformi Mașina?
          </h2>
          
          <p className="font-inter text-lg text-text-muted mb-8">
            Nu mai aștepta! Contactează-ne astăzi pentru o consultație gratuită.
          </p>
          
          <button
            onClick={handleGetStarted}
            className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105 inline-flex items-center"
          >
            <Phone className="w-5 h-5 mr-2" />
            Începe Acum
            <ArrowRight className="w-5 h-5 ml-2" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;