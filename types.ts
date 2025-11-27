export enum Category {
  CINEMA = 'Cine',
  STORE = 'Tienda',
  EVENT = 'Evento'
}

export enum ProductType {
  MERCH = 'Merchandising',
  CURATED = 'Curated Goods',
  DROP = 'Exclusive Drop'
}

export interface Movie {
  id: string;
  title: string;
  director: string;
  year: number;
  description: string;
  time: string;
  price: number;
  image: string;
  cycle?: string; // e.g., "Semana del Terror"
}

export interface Product {
  id: string;
  name: string;
  brand: string; // e.g., "Sala-Mío", "Kiko Kostadinov"
  price: number;
  type: ProductType;
  image: string;
  isLimited?: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  description: string;
  price: number;
  image: string;
  type: string; // e.g., "Coloquio", "Fiesta"
}

export interface CartItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
  category: Category;
}
