import { useCartContext, type CartItem } from '../context/CartContext';
import { useCallback } from 'react';

export const useCart = () => {
  const { cart, dispatch, total } = useCartContext();

  const addItemToCart = useCallback((item: CartItem) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  }, [dispatch]);

  const removeItemFromCart = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  }, [dispatch]);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, [dispatch]);

  return {
    cartItems: cart.items,
    total,
    addItemToCart,
    removeItemFromCart,
    clearCart,
  };
};
