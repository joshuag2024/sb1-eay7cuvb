```typescript
import { useState, useCallback } from 'react';

interface UseSwipeStackProps<T> {
  items: T[];
  onSwipeLeft?: (item: T) => void;
  onSwipeRight?: (item: T) => void;
  onStackEmpty?: () => void;
}

export function useSwipeStack<T>({ 
  items, 
  onSwipeLeft, 
  onSwipeRight,
  onStackEmpty 
}: UseSwipeStackProps<T>) {
  const [stack, setStack] = useState(items);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  const currentItem = stack[currentIndex];
  const hasMore = currentIndex < stack.length;

  const handleSwipe = useCallback((direction: 'left' | 'right') => {
    if (!hasMore) return;

    setDirection(direction);
    const item = stack[currentIndex];

    if (direction === 'left' && onSwipeLeft) {
      onSwipeLeft(item);
    } else if (direction === 'right' && onSwipeRight) {
      onSwipeRight(item);
    }

    setCurrentIndex(prev => {
      const next = prev + 1;
      if (next >= stack.length && onStackEmpty) {
        onStackEmpty();
      }
      return next;
    });

    // Reset direction after animation
    setTimeout(() => setDirection(null), 300);
  }, [currentIndex, stack, hasMore, onSwipeLeft, onSwipeRight, onStackEmpty]);

  const reset = useCallback(() => {
    setStack(items);
    setCurrentIndex(0);
    setDirection(null);
  }, [items]);

  return {
    currentItem,
    hasMore,
    direction,
    handleSwipe,
    reset
  };
}
```