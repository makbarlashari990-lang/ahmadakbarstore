export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: 'Kitchen' | 'Decor' | 'Organizer' | 'Gadgets';
  rating: number;
  reviewsCount: number;
  image: string;
  badge?: string;
  description: string;
  isCustomizable?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  image?: string;
  date: string;
}

export interface Category {
  name: string;
  icon: string;
  image: string;
}