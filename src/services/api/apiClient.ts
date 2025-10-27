interface ApiResponse<T> {
  data: T;
  error: string | null;
  loading: boolean;
}

interface ApiConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
}

export class ApiClient {
  private config: ApiConfig;
  private cache = new Map<string, { data: any; timestamp: number; ttl: number }>();

  constructor(config: ApiConfig) {
    this.config = config;
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {},
    cacheOptions?: { ttl: number }
  ): Promise<ApiResponse<T>> {
    const cacheKey = `${endpoint}-${JSON.stringify(options)}`;
    
    // Check cache first
    if (cacheOptions && this.cache.has(cacheKey)) {
      const cached = this.cache.get(cacheKey)!;
      if (Date.now() - cached.timestamp < cached.ttl) {
        return { data: cached.data, error: null, loading: false };
      }
    }

    try {
      const response = await this.fetchWithRetry(endpoint, options);
      const data = await response.json();
      
      // Cache successful responses
      if (cacheOptions && response.ok) {
        this.cache.set(cacheKey, {
          data,
          timestamp: Date.now(),
          ttl: cacheOptions.ttl
        });
      }

      return {
        data: response.ok ? data : null,
        error: response.ok ? null : data.message || 'Request failed',
        loading: false
      };
    } catch (error) {
      return {
        data: null,
        error: error instanceof Error ? error.message : 'Unknown error',
        loading: false
      };
    }
  }

  private async fetchWithRetry(endpoint: string, options: RequestInit): Promise<Response> {
    let lastError: Error;
    
    for (let i = 0; i < this.config.retries; i++) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.config.timeout);
        
        const response = await fetch(`${this.config.baseUrl}${endpoint}`, {
          ...options,
          signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        return response;
      } catch (error) {
        lastError = error as Error;
        if (i < this.config.retries - 1) {
          await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        }
      }
    }
    
    throw lastError!;
  }

  clearCache(): void {
    this.cache.clear();
  }
}

// Create singleton instance
export const apiClient = new ApiClient({
  baseUrl: import.meta.env.VITE_API_URL || '',
  timeout: 10000,
  retries: 3
});