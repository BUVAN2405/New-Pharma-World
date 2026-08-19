import React, { createContext, useContext, useState, useEffect } from 'react';
import { Medicine, CartItem } from '../types';

interface CartContextType {
  cart: CartItem[];
  addToCart: (medicine: Medicine, quantity?: number) => void;
  removeFromCart: (medicineId: number) => void;
  updateQuantity: (medicineId: number, delta: number) => void;
  setExactQuantity: (medicineId: number, qty: number) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  mrpTotal: number;
  totalDiscount: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  getItemQuantity: (medicineId: number) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'pharmacare_cart_v1';

export const CartProvider: React.FC<{
  children: React.ReactNode;
  onToast?: (type: 'success' | 'info' | 'remove', title: string, message: string) => void;
}> = ({ children, onToast }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Local storage read fallback
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  const getItemQuantity = (medicineId: number): number => {
    const item = cart.find((item) => item.medicine.id === medicineId);
    return item ? item.quantity : 0;
  };

  const addToCart = (medicine: Medicine, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.medicine.id === medicine.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      } else {
        return [...prev, { medicine, quantity }];
      }
    });

    if (onToast) {
      onToast('success', 'Added to Cart', `${medicine.productName} (${medicine.brandName}) added to cart.`);
    }
  };

  const removeFromCart = (medicineId: number) => {
    const itemToRemove = cart.find((item) => item.medicine.id === medicineId);
    setCart((prev) => prev.filter((item) => item.medicine.id !== medicineId));

    if (onToast && itemToRemove) {
      onToast('remove', 'Item Removed', `${itemToRemove.medicine.productName} removed from cart.`);
    }
  };

  const updateQuantity = (medicineId: number, delta: number) => {
    setCart((prev) => {
      return prev
        .map((item) => {
          if (item.medicine.id === medicineId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const setExactQuantity = (medicineId: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(medicineId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.medicine.id === medicineId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce(
    (acc, item) => acc + item.medicine.rate * item.quantity,
    0
  );

  const mrpTotal = cart.reduce(
    (acc, item) => acc + (item.medicine.mrp || item.medicine.rate) * item.quantity,
    0
  );

  const totalDiscount = Math.max(0, mrpTotal - subtotal);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        setExactQuantity,
        clearCart,
        totalItems,
        subtotal,
        mrpTotal,
        totalDiscount,
        isCartOpen,
        setIsCartOpen,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
