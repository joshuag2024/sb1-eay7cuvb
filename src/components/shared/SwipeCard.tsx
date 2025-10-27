```typescript
import React from 'react';
import { useSwipeGesture } from '../../hooks/useSwipeGesture';
import { X, Check } from 'lucide-react';

interface SwipeCardProps {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  children: React.ReactNode;
  showIndicators?: boolean;
}

export function SwipeCard({ 
  onSwipeLeft, 
  onSwipeRight, 
  children,
  showIndicators = true 
}: SwipeCardProps) {
  const { style, handlers, isDragging } = useSwipeGesture({
    onSwipeLeft,
    onSwipeRight,
    threshold: 100
  });

  return (
    <div className="relative">
      <div
        {...handlers}
        style={style}
        className="relative w-full touch-none"
      >
        {children}

        {/* Swipe Indicators */}
        {showIndicators && isDragging && (
          <>
            <div className="absolute left-4 top-4 bg-red-500 text-white p-2 rounded-full opacity-0 transition-opacity duration-200" style={{ opacity: style.transform.includes('-') ? 1 : 0 }}>
              <X className="w-6 h-6" />
            </div>
            <div className="absolute right-4 top-4 bg-green-500 text-white p-2 rounded-full opacity-0 transition-opacity duration-200" style={{ opacity: !style.transform.includes('-') && style.transform !== 'translate(0px, 0px)' ? 1 : 0 }}>
              <Check className="w-6 h-6" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
```