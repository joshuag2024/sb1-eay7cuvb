import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { LazyImage } from '../../shared/LazyImage';

interface DealMediaProps {
  images: string[];
}

export function DealMedia({ images }: DealMediaProps) {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  if (!images.length) return null;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="relative h-48 bg-gray-100">
      <LazyImage
        src={images[currentIndex]}
        alt={`Property image ${currentIndex + 1}`}
        className="w-full h-full object-cover"
        loadingComponent={
          <div className="w-full h-full bg-neutral-100 animate-pulse flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-accent-500 border-t-transparent rounded-full animate-spin" />
          </div>
        }
        errorComponent={
          <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-primary-400">
            Failed to load image
          </div>
        }
      />
      
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/50 text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-full bg-black/50 text-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex space-x-1">
            {images.map((_, index) => (
              <div
                key={index}
                className={`w-1.5 h-1.5 rounded-full ${
                  index === currentIndex ? 'bg-white' : 'bg-white/50'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}