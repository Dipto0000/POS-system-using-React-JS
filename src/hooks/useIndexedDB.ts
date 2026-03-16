import { useCallback } from 'react';
import { add, getAll, deleteItem, update, STORES } from '../utils/db';

export const useIndexedDB = () => {
  const getProducts = useCallback(async <T>(): Promise<T[]> => {
    return await getAll<T>(STORES.PRODUCTS);
  }, []);

  const addProduct = useCallback(async <T>(product: T) => {
    await add<T>(STORES.PRODUCTS, product);
  }, []);

  const deleteProduct = useCallback(async (id: string | number) => {
    await deleteItem(STORES.PRODUCTS, id);
  }, []);

  const getSales = useCallback(async <T>(): Promise<T[]> => {
    return await getAll<T>(STORES.SALES);
  }, []);

  const saveSale = useCallback(async <T>(sale: T) => {
    await add<T>(STORES.SALES, sale);
  }, []);

  const updateProduct = useCallback(async <T>(product: T) => {
    await update<T>(STORES.PRODUCTS, product);
  }, []);

  return {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    getSales,
    saveSale,
  };
};
