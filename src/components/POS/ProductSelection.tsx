import React, { useState } from 'react';
import { useProducts } from '../../context/ProductContext';
import { useCart } from '../../hooks/useCart';

const ProductSelection: React.FC = () => {
  const { products } = useProducts();
  const { addItemToCart } = useCart();
  
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState(1);

  const selectedProduct = products.find(p => p.id === selectedProductId);

  const handleAddToCart = () => {
    if (!selectedProduct || quantity <= 0 || quantity > selectedProduct.stock) return;
    
    addItemToCart({
      id: selectedProduct.id,
      name: selectedProduct.name,
      price: selectedProduct.price,
      quantity: quantity
    });
    
    setQuantity(1);
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 h-full">
      <h2 className="text-lg font-semibold mb-6 text-slate-800 dark:text-slate-100 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Product Selection
      </h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Select Product</label>
          <select
            value={selectedProductId}
            onChange={(e) => {
              setSelectedProductId(e.target.value);
              setQuantity(1);
            }}
            className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all cursor-pointer"
          >
            <option value="" className="dark:bg-slate-800">Choose a product...</option>
            {products.map((product) => (
              <option key={product.id} value={product.id} disabled={product.stock <= 0} className="dark:bg-slate-800">
                {product.name} - {product.price.toFixed(2)} BDT ({product.stock} in stock)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Quantity</label>
            <input
              type="number"
              min="1"
              max={selectedProduct?.stock}
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
              className={`w-full px-4 py-2 rounded-lg border bg-transparent text-slate-800 dark:text-slate-100 focus:ring-2 outline-none transition-all ${
                selectedProduct && quantity > selectedProduct.stock 
                  ? 'border-red-500 focus:ring-red-400' 
                  : 'border-slate-300 dark:border-slate-600 focus:ring-indigo-500'
              }`}
            />
            {selectedProduct && quantity > selectedProduct.stock && (
              <p className="text-xs text-red-500 mt-1 font-medium">Exceeds available stock!</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Unit Price</label>
            <div className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-medium">
              {selectedProduct ? `${selectedProduct.price.toFixed(2)}` : '0.00'}
            </div>
          </div>
        </div>

        <div className="pt-4">
          <button
            onClick={handleAddToCart}
            disabled={!selectedProduct || quantity <= 0 || quantity > selectedProduct.stock}
            className="w-full py-3 px-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductSelection;
