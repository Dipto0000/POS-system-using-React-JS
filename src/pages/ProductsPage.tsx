import React from 'react';
import ProductForm from '../components/ProductForm/ProductForm';
import ProductList from '../components/ProductList/ProductList';

const ProductsPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Product Management</h1>
          <p className="text-slate-500 dark:text-slate-400">Add and manage your inventory here.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <ProductForm />
        </div>
        <div className="lg:col-span-2">
          <ProductList />
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
