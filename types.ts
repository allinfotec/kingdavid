
export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  price: number; // Preço de Venda
  costPrice: number; // Preço de Entrada/Custo
  stock: number;
  categoryId: string;
  description: string;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export enum OrderStatus {
  PENDING = 'Pendente',
  COMPLETED = 'Concluído',
  CANCELLED = 'Cancelado'
}

export interface Order {
  id: string;
  customerName: string;
  items: CartItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  category: string;
}

export interface PaymentReminder {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export interface FinancialGoal {
  month: number;
  year: number;
  target: number;
}

export type ViewState = 'store' | 'admin' | 'checkout';
