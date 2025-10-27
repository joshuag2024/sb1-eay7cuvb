import React from 'react';
import { useLazyImage } from '../../hooks/useLazyImage';

interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc?: string;
  threshold?: number;
  rootMargin?: string;
  loadingComponent?: React.ReactNode;
  errorComponent?: React.ReactNode;
}

export function LazyImage({
  src,
  fallbackSrc,
  threshold,
  rootMargin,
  loadingComponent,
  errorComponent,
  className = '',
  alt = '',
  ...props
}: LazyImageProps) {
  const { imgRef, imageSrc, isLoading, hasError } = useLazyImage(src, {
    threshold,
    rootMargin,
    fallbackSrc
  });

  if (hasError && errorComponent) {
    return <>{errorComponent}</>;
  }

  if (isLoading && loadingComponent) {
    return (
      <div ref={imgRef} className={className}>
        {loadingComponent}
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={imageSrc}
      alt={alt}
      className={className}
      {...props}
    />
  );
}