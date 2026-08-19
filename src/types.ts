export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  tag?: 'Bestseller' | 'Spicy' | 'Veg' | 'New';
}

export interface Restaurant {
  id: number;
  name: string;
  image: string;
  rating: number;
  deliveryTime: string;
  cuisine: string;
  category: string;
  priceRange: '$' | '$$' | '$$$';
  distance: string;
  menu: MenuItem[];
}

export interface CartLine {
  restaurantId: number;
  restaurantName: string;
  item: MenuItem;
  quantity: number;
}

export type View =
  | { name: 'home' }
  | { name: 'restaurant'; restaurantId: number }
  | { name: 'checkout' }
  | { name: 'confirmation'; orderNumber: string };
