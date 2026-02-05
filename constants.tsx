
import { Category, Product } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat-1', name: 'Tapete de Sala' },
  { id: 'cat-2', name: 'Tapete Beira Cama' },
  { id: 'cat-3', name: 'Tapete Passadeira' },
  { id: 'cat-4', name: 'Tapete de Palha' },
  { id: 'cat-5', name: 'Luminária' },
  { id: 'cat-6', name: 'Abajur Personalizado' },
  { id: 'cat-7', name: 'Mandala de Palha' },
  { id: 'cat-8', name: 'Bolsa de Palha' },
  { id: 'cat-9', name: 'Espelho Personalizado' },
  { id: 'cat-10', name: 'Rede' },
  { id: 'cat-11', name: 'Rede Cadeira' }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p-1',
    name: 'Tapete de Sala Algodão Cru 2.0x2.5m',
    price: 489.90,
    costPrice: 210.00,
    stock: 8,
    categoryId: 'cat-1',
    description: 'Tapete artesanal em algodão natural, textura macia e resistente.',
    imageUrl: 'https://images.unsplash.com/photo-1575414003591-ece8d0416c7a?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'p-2',
    name: 'Luminária de Bambu Orgânica',
    price: 220.00,
    costPrice: 85.00,
    stock: 12,
    categoryId: 'cat-5',
    description: 'Luz difusa e aconchegante para ambientes rústicos e modernos.',
    imageUrl: 'https://images.unsplash.com/photo-1542728928-1413d1894ed1?q=80&w=400&auto=format&fit=crop'
  },
  {
    id: 'p-3',
    name: 'Bolsa de Palha com Alça de Couro',
    price: 135.00,
    costPrice: 45.00,
    stock: 15,
    categoryId: 'cat-8',
    description: 'Feita à mão com palha de carnaúba selecionada.',
    imageUrl: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=400&auto=format&fit=crop'
  }
];
