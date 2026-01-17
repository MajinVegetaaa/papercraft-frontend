export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;         // string as returned from API
  category: string;
  stock: string;         // string as returned from API
  rating: number;
  image: string;         // single URL from API
  tags?: string[];
  isNew?: boolean;
  isBestseller?: boolean;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  giftWrap?: boolean;
  personalization?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  // orders: Order[];
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  total: number;
  date: string;
  shippingAddress: Address;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}