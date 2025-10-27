import { useState, useRef } from 'react';

interface SwipeHandlers {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
}

export function useSwipe({ onSwipeLeft, onSwipeRight }: SwipeHandlers) {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);

  const handleStart = (clientX: number) => {
    setIsDragging(true);
    setStartX(clientX);
  };

  const handleMove = (clientX: number, event?: React.TouchEvent | React.MouseEvent) => {
    if (event) {
      event.preventDefault(); // Prevent scrolling while swiping
    }
    
    if (!isDragging) return;
    
    const diff = clientX - startX;
    // Limit the drag distance
    const maxDrag = 150;
    const boundedDiff = Math.max(Math.min(diff, maxDrag), -maxDrag);
    setOffsetX(boundedDiff);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    
    const threshold = 100; // minimum distance for a swipe
    
    if (offsetX > threshold && onSwipeRight) {
      onSwipeRight();
    } else if (offsetX < -threshold && onSwipeLeft) {
      onSwipeLeft();
    }
    
    setIsDragging(false);
    setOffsetX(0);
  };

  const handlers = {
    onMouseDown: (e: React.MouseEvent) => handleStart(e.clientX),
    onMouseMove: (e: React.MouseEvent) => handleMove(e.clientX, e),
    onMouseUp: () => handleEnd(),
    onMouseLeave: () => handleEnd(),
    onTouchStart: (e: React.TouchEvent) => {
      e.preventDefault();
      handleStart(e.touches[0].clientX);
    },
    onTouchMove: (e: React.TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX, e);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      e.preventDefault();
      handleEnd();
    },
  };

  const style = {
    transform: `translateX(${offsetX}px) rotate(${offsetX * 0.1}deg)`,
    transition: isDragging ? 'none' : 'transform 0.5s ease',
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none', // Prevent browser touch handling
  };

  return { elementRef, style, handlers };
}