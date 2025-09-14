import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const beforeAfterImages = [
    {
      before: 'https://images.pexels.com/photos/5214061/pexels-photo-5214061.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/5214044/pexels-photo-5214044.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Detailing Exterior - Compartiment motor',
      description: 'Transformare completă motor'
    },
    {
      before: 'https://images.pexels.com/photos/6872665/pexels-photo-6872665.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3862618/pexels-photo-3862618.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Detailing Interior - Tapițerie',
      description: 'Curățare profundă interior'
    },
    {
      before: 'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
      after: 'https://images.pexels.com/photos/3612194/pexels-photo-3612194.jpeg?auto=compress&cs=tinysrgb&w=800',
      title: 'Correzione Vopsea - Polish',
      description: 'Eliminare zgârieturi și defecte'
    }
  ];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPositionTouch(e);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) {
      updateSliderPositionTouch(e);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const updateSliderPosition = (e: React.MouseEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  const updateSliderPositionTouch = (e: React.TouchEvent) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
        setSliderPosition(percentage);
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % beforeAfterImages.length);
    setSliderPosition(50); // Reset slider position
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + beforeAfterImages.length) % beforeAfterImages.length);
    setSliderPosition(50); // Reset slider position
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setSliderPosition(50); // Reset slider position
  };

  const currentImage = beforeAfterImages[currentSlide];

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-dark-card to-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Before/After Section */}
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-6xl mb-6">
            Vezi <span className="text-primary">Transformarea</span>
          </h2>
          <p className="font-inter text-lg text-text-muted max-w-3xl mx-auto mb-12">
            Descoperă diferența spectaculoasă făcută de experții noștri în detailing. Trage 
            slider-ul pentru a vedea înainte și după.
          </p>
        </div>

        {/* Before/After Slider */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="relative bg-dark-card rounded-3xl overflow-hidden shadow-gold-lg">
            <div 
              ref={containerRef}
              className="relative h-96 md:h-[500px] cursor-ew-resize select-none"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {/* Before Image */}
              <div className="absolute inset-0">
                <img
                  src={currentImage.before}
                  alt="Before"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-6 left-6 bg-gray-800/80 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="font-poppins font-bold text-white text-sm">ÎNAINTE</span>
                </div>
              </div>

              {/* After Image */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img
                  src={currentImage.after}
                  alt="After"
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute top-6 right-6 bg-primary/90 backdrop-blur-sm rounded-full px-4 py-2">
                  <span className="font-poppins font-bold text-background text-sm">DUPĂ</span>
                </div>
              </div>

              {/* Slider Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
                style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
              >
                {/* Slider Handle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center cursor-ew-resize hover:scale-110 transition-transform duration-200">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                    <div className="flex space-x-0.5">
                      <div className="w-0.5 h-3 bg-white rounded-full"></div>
                      <div className="w-0.5 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Comparison Text */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="font-inter text-white text-sm">← Trage pentru a compara →</span>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-3 transition-all duration-200 z-20"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white rounded-full p-3 transition-all duration-200 z-20"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Slide Info */}
            <div className="p-6 text-center">
              <h3 className="font-poppins font-bold text-xl text-white mb-2">
                {currentImage.title}
              </h3>
              <p className="font-inter text-text-muted">
                {currentImage.description}
              </p>
            </div>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {beforeAfterImages.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-200 ${
                  index === currentSlide ? 'bg-primary scale-125' : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>

          {/* Vezi Galeria Button */}
          <div className="text-center mt-8">
            <button
              onClick={() => {
                // You can modify this to open a modal, navigate to a gallery page, or scroll to another section
                window.open('https://www.facebook.com/lusdetailing/photos', '_blank');
              }}
              className="bg-primary hover:bg-accent-hover text-background font-poppins font-semibold px-8 py-4 rounded-xl transition-all duration-300 hover:shadow-gold-lg hover:scale-105"
            >
              Vezi Galeria
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;