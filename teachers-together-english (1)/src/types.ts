export interface Testimonial {
  image: string;
  name: string;
  role: string;
  quote: string;
  context: string;
}

export interface FeatureGroup {
  id: string;
  title: string;
  description: string;
  subfeatures: string[];
  illustrationType: 'curriculum' | 'classroom' | 'tracking' | 'ai' | 'business';
}

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  isUltimate: boolean;
  description: string;
  features: string[];
  cta: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
