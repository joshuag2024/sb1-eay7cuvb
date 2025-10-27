// SEO utilities for better search engine optimization
export class SEOManager {
  static updateTitle(title: string, siteName = 'KingdomTap'): void {
    document.title = title ? `${title} | ${siteName}` : siteName;
  }

  static updateMetaDescription(description: string): void {
    let metaDescription = document.querySelector('meta[name="description"]');
    
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    
    metaDescription.setAttribute('content', description);
  }

  static updateCanonicalUrl(url: string): void {
    let canonical = document.querySelector('link[rel="canonical"]');
    
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    
    canonical.setAttribute('href', url);
  }

  static updateOpenGraph(data: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: string;
  }): void {
    const ogTags = [
      { property: 'og:title', content: data.title },
      { property: 'og:description', content: data.description },
      { property: 'og:image', content: data.image },
      { property: 'og:url', content: data.url },
      { property: 'og:type', content: data.type || 'website' }
    ];

    ogTags.forEach(({ property, content }) => {
      if (!content) return;

      let meta = document.querySelector(`meta[property="${property}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    });
  }

  static addStructuredData(data: object): void {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }
}

// Hook for managing page SEO
export function useSEO(seoData: {
  title?: string;
  description?: string;
  canonical?: string;
  openGraph?: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
  };
}) {
  React.useEffect(() => {
    if (seoData.title) {
      SEOManager.updateTitle(seoData.title);
    }

    if (seoData.description) {
      SEOManager.updateMetaDescription(seoData.description);
    }

    if (seoData.canonical) {
      SEOManager.updateCanonicalUrl(seoData.canonical);
    }

    if (seoData.openGraph) {
      SEOManager.updateOpenGraph(seoData.openGraph);
    }

    return () => {
      // Reset to default on unmount
      SEOManager.updateTitle('');
    };
  }, [seoData]);
}