import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { CartLine, MenuItem } from '../types';

const STORAGE_KEY = 'foodhub_cart_v1';

interface CartContextValue {
  lines: CartLine[];
  restaurantId: number | null;
  restaurantName: string | null;
  addItem: (restaurantId: number, restaurantName: string, item: MenuItem) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

function loadInitialCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
    return [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // storage unavailable — cart just won't persist across reloads
    }
  }, [lines]);

  const addItem = (restaurantId: number, restaurantName: string, item: MenuItem) => {
    setLines((prev) => {
      // Switching restaurants clears the existing cart — single-restaurant orders only
      if (prev.length > 0 && prev[0].restaurantId !== restaurantId) {
        return [{ restaurantId, restaurantName, item, quantity: 1 }];
      }
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { restaurantId, restaurantName, item, quantity: 1 }];
    });
  };

  const removeItem = (itemId: string) => {
    setLines((prev) => prev.filter((l) => l.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    setLines((prev) =>
      prev.map((l) => (l.item.id === itemId ? { ...l, quantity } : l))
    );
  };

  const clearCart = () => setLines([]);

  const itemCount = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0),
    [lines]
  );

  const restaurantId = lines[0]?.restaurantId ?? null;
  const restaurantName = lines[0]?.restaurantName ?? null;

  return (
    <CartContext.Provider
      value={{
        lines,
        restaurantId,
        restaurantName,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        itemCount,
        subtotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
