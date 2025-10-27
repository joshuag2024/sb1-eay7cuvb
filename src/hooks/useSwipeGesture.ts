```typescript
import { useState, useRef, useCallback } from 'react';

interface SwipeState {
  isDragging: boolean;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
}

interface UseSwipeGestureProps {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
  lockVertical?: boolean;
}

export function useSwipeGesture({ 
  onSwipeLeft, 
  onSwipeRight, 
  threshold = 100,
  lockVertical = true
}: UseSwipeGestureProps = {}) {
  const [state, setState] = useState<SwipeState>({
    isDragging: false,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0
  });

  const velocityRef = useRef({ x: 0, y: 0 });
  const lastTimeRef = useRef(0);
  const lastPositionRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number>();

  const handleStart = useCallback((x: number, y: number) => {
    setState(prev => ({
      ...prev,
      isDragging: true,
      startX: x,
      startY: y,
      offsetX: 0,
      offsetY: 0
    }));
    lastTimeRef.current = Date.now();
    lastPositionRef.current = { x, y };
    velocityRef.current = { x: 0, y: 0 };
  }, []);

  const handleMove = useCallback((x: number, y: number, event?: React.TouchEvent | React.MouseEvent) => {
    if (event) {
      event.preventDefault();
    }

    setState(prev => {
      if (!prev.isDragging) return prev;

      const deltaX = x - prev.startX;
      const deltaY = lockVertical ? 0 : y - prev.startY;
      const now = Date.now();
      const deltaTime = now - lastTimeRef.current;

      if (deltaTime > 0) {
        velocityRef.current = {
          x: (x - lastPositionRef.current.x) / deltaTime,
          y: (y - lastPositionRef.current.y) / deltaTime
        };
      }

      lastTimeRef.current = now;
      lastPositionRef.current = { x, y };

      // Add rotation based on swipe distance
      const rotation = (deltaX * 0.1);

      return {
        ...prev,
        offsetX: deltaX,
        offsetY: deltaY,
        rotation
      };
    });
  }, [lockVertical]);

  const handleEnd = useCallback(() => {
    setState(prev => {
      if (!prev.isDragging) return prev;

      const velocity = velocityRef.current.x;
      const isFlick = Math.abs(velocity) > 0.5;
      const direction = isFlick ? Math.sign(velocity) : Math.sign(prev.offsetX);

      if (Math.abs(prev.offsetX) > threshold || isFlick) {
        if (direction > 0 && onSwipeRight) {
          onSwipeRight();
        } else if (direction < 0 && onSwipeLeft) {
          onSwipeLeft();
        }
      }

      // Animate back to center if no swipe
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }

      const animate = () => {
        setState(current => {
          const newOffsetX = current.offsetX * 0.8;
          const newOffsetY = current.offsetY * 0.8;
          const newRotation = current.rotation * 0.8;

          if (Math.abs(newOffsetX) < 0.1 && Math.abs(newOffsetY) < 0.1) {
            return {
              ...current,
              isDragging: false,
              offsetX: 0,
              offsetY: 0,
              rotation: 0
            };
          }

          frameRef.current = requestAnimationFrame(animate);
          return {
            ...current,
            offsetX: newOffsetX,
            offsetY: newOffsetY,
            rotation: newRotation
          };
        });
      };

      frameRef.current = requestAnimationFrame(animate);
      return prev;
    });
  }, [threshold, onSwipeLeft, onSwipeRight]);

  const handlers = {
    onMouseDown: (e: React.MouseEvent) => handleStart(e.clientX, e.clientY),
    onMouseMove: (e: React.MouseEvent) => handleMove(e.clientX, e.clientY, e),
    onMouseUp: handleEnd,
    onMouseLeave: handleEnd,
    onTouchStart: (e: React.TouchEvent) => {
      e.preventDefault();
      handleStart(e.touches[0].clientX, e.touches[0].clientY);
    },
    onTouchMove: (e: React.TouchEvent) => {
      e.preventDefault();
      handleMove(e.touches[0].clientX, e.touches[0].clientY, e);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      e.preventDefault();
      handleEnd();
    }
  };

  const style = {
    transform: `translate(${state.offsetX}px, ${state.offsetY}px) rotate(${state.rotation}deg)`,
    transition: state.isDragging ? 'none' : 'transform 0.5s ease',
    cursor: state.isDragging ? 'grabbing' : 'grab',
    touchAction: 'none'
  };

  return { style, handlers, isDragging: state.isDragging };
}
```