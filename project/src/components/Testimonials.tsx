import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Alexandru Popescu',
      location: 'Suceava',
      rating: 5,
      text: 'Am fost uimit de calitatea serviciilor! Mașina mea arată ca nouă după detailing-ul complet. Recomand cu încredere!',
      service: 'Pachet CORRECTION',
    },
    {
      name: 'Maria Ionescu',
      location: 'Botoșani',
      rating: 5,
      text: 'Professionalism de excepție! Au venit la domiciliu și au făcut o treabă impecabilă. Ceramic coating-ul e fantastic!',
      service: 'Ceramic Coating',
    },
    {
      name: 'Radu Georgescu',
      location: 'Iași',
      rating: 5,
      text: 'Sunt client fidel de 3 ani. Mereu sunt mulțumit de rezultate. Echipa LUS știe ce face!',
      service: 'Detailing Interior',
    },
    {
      name: 'Elena Popa',
      location: 'Suceava',
      rating: 5,
      text: 'Farurile restaurate arată incredibil! Serviciu rapid și profesionist. Mă întorc cu siguranță!',
      service: 'Restaurare Faruri',
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-background to-dark-card">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6">
            Ce Spun <span className="text-primary">Clienții</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-2xl mx-auto">
            Peste 500 de clienți mulțumiți care ne recomandă cu încredere
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-dark-card rounded-3xl p-8 md:p-12 shadow-dark">
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-6 h-6 ${
                      i < testimonials[currentIndex].rating
                        ? 'text-primary fill-current'
                        : 'text-gray-400'
                    }`}
                  />
                ))}
              </div>
              
              <blockquote className="font-inter text-lg md:text-xl text-text-muted mb-8 italic">
                "{testimonials[currentIndex].text}"
              </blockquote>
              
              <div>
                <div className="font-poppins font-semibold text-white text-lg">
                  {testimonials[currentIndex].name}
                </div>
                <div className="font-inter text-text-muted">
                  {testimonials[currentIndex].location} • {testimonials[currentIndex].service}
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 bg-primary hover:bg-accent-hover text-background rounded-full p-3 transition-colors duration-200"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 bg-primary hover:bg-accent-hover text-background rounded-full p-3 transition-colors duration-200"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentIndex ? 'bg-primary' : 'bg-gray-600'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;