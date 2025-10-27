```typescript
import React from 'react';
import { SwipeCard } from './SwipeCard';
import { useSwipeStack } from '../../hooks/useSwipeStack';

interface SwipeStackProps<T> {
  items: T[];
  renderItem: (item: T) => React.ReactNode;
  onSwipeLeft?: (item: T) => void;
  onSwipeRight?: (item: T) => void;
  onStackEmpty?: () => void;
}

export function SwipeStack<T>({ 
  items, 
  renderItem,
  onSwipeLeft,
  onSwipeRight,
  onStackEmpty
}: SwipeStackProps<T>) {
  const { 
    currentItem, 
    hasMore, 
    direction,
    handleSwipe 
  } = useSwipeStack({
    items,
    onSwipeLeft,
    onSwipeRight,
    onStackEmpty
  });

  if (!hasMore) {
    return null;
  }

  return (
    <div className="relative">
      {/* Next card (for smooth transition) */}
      {items[currentItem + 1] && (
        <div className="absolute inset-0 pointer-events-none">
          {renderItem(items[currentItem + 1])}
        </div>
      )}

      {/* Current card */}
      <div className={`transition-transform duration-300 ${
        direction === 'left' ? '-translate-x-full rotate-12' :
        direction === 'right' ? 'translate-x-full -rotate-12' :
        ''
      }`}>
        <SwipeCard
          onSwipeLeft={() => handleSwipe('left')}
          onSwipeRight={() => handleSwipe('right')}
        >
          {renderItem(currentItem)}
        </SwipeCard>
      </div>
    </div>
  );
}
```