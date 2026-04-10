import React, { createContext, useContext, useState } from 'react';
import type { Product } from '../types/Product';

interface ProductContextType {
  selectedProducts: Product[];
  addProduct: (product: Product) => void;
  removeProduct: (productId: number) => void;
  isSelected: (productId: number) => boolean;
  clearAll: () => void;
}

// Crear el contexto
export const ProductContext = createContext<ProductContextType | undefined>(undefined);

// Provider component
export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);

  const addProduct = (product: Product) => {
    setSelectedProducts((prev) => {
      // Evitar duplicados
      if (!prev.some((p) => p.id === product.id)) {
        return [...prev, product];
      }
      return prev;
    });
  };

  const removeProduct = (productId: number) => {
    setSelectedProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const isSelected = (productId: number): boolean => {
    return selectedProducts.some((p) => p.id === productId);
  };

  const clearAll = () => {
    setSelectedProducts([]);
  };

  const value: ProductContextType = {
    selectedProducts,
    addProduct,
    removeProduct,
    isSelected,
    clearAll,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
};

// Hook personalizado para usar el contexto
export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext debe ser usado dentro de ProductProvider');
  }
  return context;
};
