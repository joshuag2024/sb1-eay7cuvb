// Performance monitoring utilities
export class PerformanceMonitor {
  private static marks = new Map<string, number>();

  static startMark(name: string): void {
    this.marks.set(name, performance.now());
  }

  static endMark(name: string): number {
    const startTime = this.marks.get(name);
    if (!startTime) {
      console.warn(`No start mark found for: ${name}`);
      return 0;
    }

    const duration = performance.now() - startTime;
    this.marks.delete(name);
    
    if (import.meta.env.DEV) {
      console.log(`⏱️ ${name}: ${duration.toFixed(2)}ms`);
    }

    return duration;
  }

  static measureComponent<T extends Record<string, any>>(
    Component: React.ComponentType<T>,
    displayName?: string
  ): React.ComponentType<T> {
    const WrappedComponent = (props: T) => {
      const componentName = displayName || Component.displayName || Component.name;
      
      React.useEffect(() => {
        this.startMark(`${componentName}-render`);
        return () => {
          this.endMark(`${componentName}-render`);
        };
      });

      return React.createElement(Component, props);
    };

    WrappedComponent.displayName = `PerformanceMonitor(${displayName || Component.displayName || Component.name})`;
    return WrappedComponent;
  }
}

// Debounce utility for search and input handling
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Throttle utility for scroll and resize events
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

// Lazy loading utility
export function createLazyComponent<T extends Record<string, any>>(
  importFunc: () => Promise<{ default: React.ComponentType<T> }>,
  fallback?: React.ComponentType
) {
  return React.lazy(async () => {
    PerformanceMonitor.startMark('lazy-component-load');
    const module = await importFunc();
    PerformanceMonitor.endMark('lazy-component-load');
    return module;
  });
}