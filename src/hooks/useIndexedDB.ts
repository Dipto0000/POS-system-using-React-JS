import { useCallback } from 'react';
import { add, getAll, deleteItem, STORES } from '../utils/db';

export const useIndexedDB = () => {
  const getProducts = useCallback(async () => {
    return await getAll(STORES.PRODUCTS);
  }, []);

  const addProduct = useCallback(async (product: any) => {
    await add(STORES.PRODUCTS, product);
  }, []);

  const deleteProduct = useCallback(async (id: string | number) => {
    await deleteItem(STORES.PRODUCTS, id);
  }, []);

  const getSales = useCallback(async () => {
    return await getAll(STORES.SALES);
  }, []);

  const saveSale = useCallback(async (sale: any) => {
    await add(STORES.SALES, sale);
  }, []);

  return {
    getProducts,
    addProduct,
    deleteProduct,
    getSales,
    saveSale,
  };
};
