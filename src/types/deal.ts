export interface DealPreferencesData {
  priceRange: {
    min: number;
    max: number;
  };
  propertyTypes: string[];
  locationRadius: number;
  minRoi: number;
}

export interface DealFormData {
  title: string;
  description: string;
  price: string;
  propertyType: string;
  location: {
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  roi: string;
  images: File[];
  tags: string[];
}

export interface Deal {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: number;
  propertyType: string;
  roi: number;
  location: {
    address: string;
    city: string;
    state: string;
    zip: string;
  };
  images: string[];
  tags?: string[];
  status: 'active' | 'pending' | 'sold';
  createdAt: Date;
  updatedAt: Date;
  metrics: {
    views: number;
    likes: number;
    shares: number;
  };
  engagement: {
    likes: string[];
    comments: Array<{
      id: string;
      userId: string;
      content: string;
      createdAt: Date;
    }>;
    shares: string[];
  };
}