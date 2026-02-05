
import React, { useState, useEffect } from 'react';
import { Product, Category, Order, CartItem, OrderStatus, ViewState, Expense, PaymentReminder, FinancialGoal } from './types';
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES } from './constants';
import Navbar from './components/Navbar';
import StoreView from './components/StoreView';
import AdminDashboard from './components/AdminDashboard';
import CheckoutModal from './components/CheckoutModal';

const App: React.FC = () => {
  // Persistence logic
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('vpro_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });

  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = localStorage.getItem('vpro_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('vpro_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const saved = localStorage.getItem('vpro_expenses');
    return saved ? JSON.parse(saved) : [];
  });

  const [reminders, setReminders] = useState<PaymentReminder[]>(() => {
    const saved = localStorage.getItem('vpro_reminders');
    return saved ? JSON.parse(saved) : [];
  });

  const [goal, setGoal] = useState<FinancialGoal>(() => {
    const saved = localStorage.getItem('vpro_goal');
    return saved ? JSON.parse(saved) : { month: new Date().getMonth(), year: new Date().getFullYear(), target: 5000 };
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentView, setCurrentView] = useState<ViewState>('store');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('vpro_products', JSON.stringify(products));
    localStorage.setItem('vpro_categories', JSON.stringify(categories));
    localStorage.setItem('vpro_orders', JSON.stringify(orders));
    localStorage.setItem('vpro_expenses', JSON.stringify(expenses));
    localStorage.setItem('vpro_reminders', JSON.stringify(reminders));
    localStorage.setItem('vpro_goal', JSON.stringify(goal));
  }, [products, categories, orders, expenses, reminders, goal]);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const finalizeOrder = (customerName: string) => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const newOrder: Order = {
      id: `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      customerName,
      items: [...cart],
      total,
      status: OrderStatus.COMPLETED, // Automatically completed for this demo
      createdAt: new Date().toISOString()
    };

    setProducts(prev => prev.map(p => {
      const cartItem = cart.find(ci => ci.product.id === p.id);
      return cartItem ? { ...p, stock: Math.max(0, p.stock - cartItem.quantity) } : p;
    }));

    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
    setIsCheckoutOpen(false);
    alert('Venda registrada e estoque atualizado!');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex flex-col text-slate-800">
      <Navbar 
        view={currentView} 
        setView={setCurrentView} 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onCartClick={() => setIsCheckoutOpen(true)}
      />

      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        {currentView === 'store' ? (
          <StoreView 
            products={products} 
            categories={categories} 
            addToCart={addToCart} 
          />
        ) : (
          <AdminDashboard 
            products={products} 
            setProducts={setProducts}
            categories={categories}
            setCategories={setCategories}
            orders={orders}
            setOrders={setOrders}
            expenses={expenses}
            setExpenses={setExpenses}
            reminders={reminders}
            setReminders={setReminders}
            goal={goal}
            setGoal={setGoal}
          />
        )}
      </main>

      {isCheckoutOpen && (
        <CheckoutModal 
          cart={cart} 
          onClose={() => setIsCheckoutOpen(false)} 
          onConfirm={finalizeOrder}
          onRemove={removeFromCart}
        />
      )}

      <footer className="bg-white border-t py-8 text-center text-gray-400 text-sm">
        <p className="font-medium text-gray-600 mb-1">Casa de Pano &copy; {new Date().getFullYear()}</p>
        <p className="italic text-amber-600/70 font-medium">O Bom gosto mora aqui</p>
      </footer>
    </div>
  );
};

export default App;
