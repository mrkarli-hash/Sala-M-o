import { Movie, Product, Event, ProductType } from './types';

export const MOVIES: Movie[] = [
  {
    id: 'm1',
    title: 'La Haine',
    director: 'Mathieu Kassovitz',
    year: 1995,
    description: 'Tres amigos de un barrio marginal de París viven un día caótico tras una revuelta violenta.',
    time: '18:00',
    price: 8,
    image: 'https://picsum.photos/id/200/400/600',
    cycle: 'Clásicos Modernos'
  },
  {
    id: 'm2',
    title: 'Suspiria',
    director: 'Dario Argento',
    year: 1977,
    description: 'Una joven bailarina descubre oscuros secretos en una prestigiosa academia de danza alemana.',
    time: '20:30',
    price: 8,
    image: 'https://picsum.photos/id/201/400/600',
    cycle: 'Semana del Terror'
  },
  {
    id: 'm3',
    title: 'In the Mood for Love',
    director: 'Wong Kar-wai',
    year: 2000,
    description: 'Dos vecinos forman un fuerte vínculo después de sospechar actividades extramatrimoniales de sus cónyuges.',
    time: '22:45',
    price: 9,
    image: 'https://picsum.photos/id/202/400/600',
    cycle: 'Cine de Autor'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Hoodie Oversized "Mío"',
    brand: 'Sala-Mío',
    price: 65,
    type: ProductType.MERCH,
    image: 'https://picsum.photos/id/301/500/500'
  },
  {
    id: 'p2',
    name: 'Tote Bag "Cinema"',
    brand: 'Sala-Mío',
    price: 25,
    type: ProductType.MERCH,
    image: 'https://picsum.photos/id/302/500/500'
  },
  {
    id: 'p3',
    name: 'KK Trousers - Edición Limitada',
    brand: 'Kiko Kostadinov',
    price: 250,
    type: ProductType.DROP,
    isLimited: true,
    image: 'https://picsum.photos/id/304/500/500'
  },
  {
    id: 'p4',
    name: 'Vinilo: Ryuichi Sakamoto - 12',
    brand: 'Curated Audio',
    price: 45,
    type: ProductType.CURATED,
    image: 'https://picsum.photos/id/305/500/500'
  },
  {
    id: 'p5',
    name: 'Art Book: Ignasi Monreal',
    brand: 'Taschen',
    price: 60,
    type: ProductType.CURATED,
    image: 'https://picsum.photos/id/306/500/500'
  }
];

export const EVENTS: Event[] = [
  {
    id: 'e1',
    title: 'Coloquio: El futuro del cine en Cádiz',
    date: '15 Nov - 19:00',
    description: 'Charla abierta con directores locales y críticos de cine tras la proyección.',
    price: 0,
    image: 'https://picsum.photos/id/401/800/400',
    type: 'Coloquio'
  },
  {
    id: 'e2',
    title: 'Opening Party: Ciclo Terror',
    date: '31 Oct - 23:00',
    description: 'Música ambiental oscura, cócteles temáticos y networking creativo.',
    price: 15,
    image: 'https://picsum.photos/id/402/800/400',
    type: 'Fiesta'
  }
];
