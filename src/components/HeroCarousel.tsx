import React, { useState, useEffect } from 'react';
import { HERO_BANNERS } from '../data/mockData';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

interface HeroCarouselProps {
  onSelectBannerCategory: (cat: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onSelectBannerCategory }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 4500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? HERO_BANNERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_BANNERS.length);
  };

  const currentBanner = HERO_BANNERS[currentIndex];

  return (
    <div 
      className="relative max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 my-2 sm:my-3 select-none"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Banner Container */}
      <div className="relative h-48 sm:h-64 md:h-72 lg:h-80 rounded shadow-sm overflow-hidden group">
        
        {/* Dynamic Gradient & Content */}
        <div 
          className={`w-full h-full flex flex-col md:flex-row items-center justify-between p-4 sm:p-8 lg:p-10 ${currentBanner.bgGradient} ${currentBanner.bgColor} transition-all duration-700`}
        >
          {/* Banner Copy & CTAs */}
          <div className="flex-1 text-white z-10 max-w-xl text-center md:text-left">
            <span className="inline-block px-2.5 py-0.5 mb-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-yellow-400 text-gray-900 rounded-xs">
              {currentBanner.subtitle}
            </span>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight mb-1 sm:mb-2 leading-tight">
              {currentBanner.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-200 mb-2 font-medium">
              {currentBanner.tagline}
            </p>
            <div className="text-sm sm:text-base font-extrabold text-yellow-300 mb-3 sm:mb-5">
              {currentBanner.discount}
            </div>

            <button
              onClick={() => onSelectBannerCategory(currentBanner.category)}
              className="inline-flex items-center gap-2 bg-[#ff9f00] hover:bg-[#e89000] text-gray-950 font-bold text-xs sm:text-sm px-4 sm:px-6 py-2 sm:py-2.5 rounded shadow hover:shadow-md transition-all active:scale-95"
            >
              {currentBanner.buttonText}
            </button>
          </div>

          {/* Banner Hero Image */}
          <div className="hidden md:flex flex-1 justify-end h-full items-center relative">
            <div className="w-56 h-56 lg:w-72 lg:h-72 rounded-full bg-white/10 absolute -right-6 blur-2xl pointer-events-none" />
            <img
              src={currentBanner.image}
              alt={currentBanner.title}
              className="max-h-56 lg:max-h-72 w-auto object-contain rounded-md shadow-lg transform group-hover:scale-102 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Carousel Arrow Controls */}
        <button
          onClick={handlePrev}
          aria-label="Previous Banner"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-9 h-16 bg-white/80 hover:bg-white text-gray-800 flex items-center justify-center rounded-r shadow-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={handleNext}
          aria-label="Next Banner"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-16 bg-white/80 hover:bg-white text-gray-800 flex items-center justify-center rounded-l shadow-md transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Bottom Pagination Dots & Play/Pause */}
        <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/30 backdrop-blur-xs px-3 py-1 rounded-full z-10">
          {HERO_BANNERS.map((banner, idx) => (
            <button
              key={banner.id}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all ${
                currentIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            aria-label={isPlaying ? 'Pause banner autoplay' : 'Resume banner autoplay'}
            className="text-white/70 hover:text-white ml-1"
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </div>

      </div>
    </div>
  );
};
