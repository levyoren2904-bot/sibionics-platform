// Product types
export interface Product {
  id: string;
  slug: string;
  name: string;
  nameKey: string;
  descriptionKey: string;
  price: number;
  currency: string;
  images: string[];
  features: string[];
  inStock: boolean;
  category: string;
}

// Cart types
export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  currency: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

// Article types
export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  titleEn?: string;
  descriptionEn?: string;
  category: ArticleCategory;
  readingTime: number;
  publishedAt: string;
  updatedAt?: string;
  medicalReview: boolean;
  featured?: boolean;
  image?: string;
  tags?: string[];
}

export type ArticleCategory = 'basics' | 'diabetes' | 'performance' | 'product' | 'research';

export interface Article extends ArticleMeta {
  content: string;
}

// Navigation types
export interface NavItem {
  labelKey: string;
  href: string;
  children?: NavItem[];
}

// Checkout types
export interface CheckoutFormData {
  // Customer info
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  // Shipping
  address: string;
  city: string;
  zipCode: string;
  country: string;
  shippingMethod: string;
  // Payment
  cardNumber: string;
  cardExpiry: string;
  cardCvc: string;
  cardName: string;
}

export type CheckoutStep = 'info' | 'shipping' | 'payment' | 'confirmation';

// Support types
export interface SupportCategory {
  id: string;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  articles: SupportArticle[];
}

export interface SupportArticle {
  titleKey: string;
  contentKey: string;
}

// FAQ types
export interface FAQItem {
  questionKey: string;
  answerKey: string;
}
