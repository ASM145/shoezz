import React, { createContext, useState, ReactNode } from 'react';
import { Shoe } from '../../type';

export type CartItem = {
  shoe: Shoe;
  size: number;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (shoe: Shoe, size: number) => void;
};

export const CartContext = createContext<CartContextType>({
  cart: [],
  addToCart: () => {},
});

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (shoe: Shoe, size: number) => {
    setCart(prev => {
      const existing = prev.find(
        item => item.shoe.id === shoe.id && item.size === size
      );

      if (existing) {
        return prev.map(item =>
          item === existing
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { shoe, size, quantity: 1 }];
    });
  };

  return (
    <CartContext.Provider value={{ cart, addToCart }}>
      {children}
    </CartContext.Provider>
  );
};
