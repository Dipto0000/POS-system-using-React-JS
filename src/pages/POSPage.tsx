import React, { useState } from 'react';
import ProductSelection from '../components/POS/ProductSelection';
import CartSummary from '../components/POS/CartSummary';
import SellModal from '../components/SellModal/SellModal';

const POSPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [layoutOrder, setLayoutOrder] = useState<('selection' | 'summary')[]>(['selection', 'summary']);
  const [draggedItem, setDraggedItem] = useState<'selection' | 'summary' | null>(null);

  const handleDragStart = (item: 'selection' | 'summary') => {
    setDraggedItem(item);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (targetItem: 'selection' | 'summary') => {
    if (draggedItem && draggedItem !== targetItem) {
      setLayoutOrder([targetItem, draggedItem]);
    }
    setDraggedItem(null);
  };

  return (
    <div className="max-w-7xl mx-auto h-[calc(100vh-160px)] flex flex-col gap-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Point of Sale</h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Create a new sale by adding products to cart.</p>
        </div>
        <div className="text-xs px-3 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 font-medium italic">
          Tip: You can drag and swap the sections
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full min-h-[500px]">
        {layoutOrder.map((item) => (
          <div
            key={item}
            draggable
            onDragStart={() => handleDragStart(item)}
            onDragOver={handleDragOver}
            onDrop={() => handleDrop(item)}
            className={`cursor-grab active:cursor-grabbing ${
              item === 'selection' ? 'lg:col-span-5' : 'lg:col-span-7'
            } transition-all duration-300 ease-in-out`}
          >
            {item === 'selection' ? (
              <ProductSelection />
            ) : (
              <CartSummary onCheckout={() => setIsModalOpen(true)} />
            )}
          </div>
        ))}
      </div>

      <SellModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={() => {
          // You could add a toast notification here
          console.log('Sale completed successfully!');
        }}
      />
    </div>
  );
};

export default POSPage;
