import { useState, useEffect, useRef, useCallback } from 'react';

interface UseLazyImageOptions {
  threshold?: number;
  rootMargin?: string;
  fallbackSrc?: string;
}

export function useLazyImage(
  src: string,
  options: UseLazyImageOptions = {}
) {
  const { threshold = 0.1, rootMargin = '50px', fallbackSrc } = options;
  const [imageSrc, setImageSrc] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver>();

  const loadImage = useCallback((imageSrc: string) => {
    setIsLoading(true);
    setHasError(false);

    const img = new Image();
    
    img.onload = () => {
      setImageSrc(imageSrc);
      setIsLoading(false);
    };
    
    img.onerror = () => {
      setHasError(true);
      setIsLoading(false);
      if (fallbackSrc) {
        setImageSrc(fallbackSrc);
      }
    };
    
    img.src = imageSrc;
  }, [fallbackSrc]);

  useEffect(() => {
    const currentImg = imgRef.current;
    
    if (!currentImg || !src) return;

    // Create intersection observer
    observerRef.current = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          loadImage(src);
          observerRef.current?.unobserve(currentImg);
        }
      },
      { threshold, rootMargin }
    );

    observerRef.current.observe(currentImg);

    return () => {
      if (observerRef.current && currentImg) {
        observerRef.current.unobserve(currentImg);
      }
    };
  }, [src, threshold, rootMargin, loadImage]);

  return {
    imgRef,
    imageSrc,
    isLoading,
    hasError
  };
}