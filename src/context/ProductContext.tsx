import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useIndexedDB } from '../hooks/useIndexedDB';

export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  createdAt: string;
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => Promise<void>;
  updateStock: (productId: string, quantity: number) => Promise<void>;
  loading: boolean;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { getProducts, addProduct: dbAddProduct, updateProduct: dbUpdateProduct } = useIndexedDB();

  const loadProducts = useCallback(async () => {
    try {
      const data = await getProducts<Product>();
      setProducts(data);
    } catch (err) {
      console.error('Failed to load products:', err);
    } finally {
      setLoading(false);
    }
  }, [getProducts]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const addProduct = async (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    await dbAddProduct(newProduct);
    await loadProducts();
  };

  const updateStock = async (productId: string, quantity: number) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      const updatedProduct = { ...product, stock: product.stock - quantity };
      await dbUpdateProduct(updatedProduct);
      await loadProducts();
    }
  };

  return (
    <ProductContext.Provider value={{ products, addProduct, updateStock, loading }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};
