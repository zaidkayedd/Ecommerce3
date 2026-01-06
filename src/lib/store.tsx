'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { products as initialProducts, type Product } from '@/lib/products';

interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  status: 'unread' | 'read';
}

interface StoreContextType {
  products: Product[];
  messages: Message[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addMessage: (message: Omit<Message, 'id' | 'date' | 'status'>) => void;
  markMessageAsRead: (id: string) => void;
  deleteMessage: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('store-products');
    const savedMessages = localStorage.getItem('store-messages');

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(initialProducts);
    }

    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    }
  }, []);

  // Save products to localStorage whenever they change
  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('store-products', JSON.stringify(products));
    }
  }, [products]);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('store-messages', JSON.stringify(messages));
    }
  }, [messages]);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
    };
    setProducts([...products, newProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const addMessage = (message: Omit<Message, 'id' | 'date' | 'status'>) => {
    const newMessage: Message = {
      ...message,
      id: Date.now().toString(),
      date: new Date().toISOString(),
      status: 'unread',
    };
    setMessages([newMessage, ...messages]);
  };

  const markMessageAsRead = (id: string) => {
    setMessages(messages.map(m => m.id === id ? { ...m, status: 'read' as const } : m));
  };

  const deleteMessage = (id: string) => {
    setMessages(messages.filter(m => m.id !== id));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        messages,
        addProduct,
        updateProduct,
        deleteProduct,
        addMessage,
        markMessageAsRead,
        deleteMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
