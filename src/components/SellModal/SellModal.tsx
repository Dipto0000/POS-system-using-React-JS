import React, { useState, useEffect } from 'react';
import { useCart } from '../../hooks/useCart';
import { useIndexedDB } from '../../hooks/useIndexedDB';
import { useProducts } from '../../context/ProductContext';

interface SellModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const SellModal: React.FC<SellModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const { total, cartItems, clearCart } = useCart();
  const { saveSale } = useIndexedDB();
  const { updateStock } = useProducts();

  const [customerName, setCustomerName] = useState('');
  const [amountPaid, setAmountPaid] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Set initial amount paid to total
  useEffect(() => {
    if (isOpen) {
      setAmountPaid(total);
      setStatus('idle');
      setCustomerName('');
    }
  }, [isOpen, total]);

  const remainingBalance = total - amountPaid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'idle') return;

    setStatus('submitting');
    try {
      // 1. Save sale
      const sale = {
        id: crypto.randomUUID(),
        date: new Date().toISOString(),
        customerName: customerName || 'Walk-in Customer',
        items: cartItems,
        totalAmount: total,
        paidAmount: amountPaid,
        remainingAmount: remainingBalance,
        paymentMethod: paymentMethod,
      };

      await saveSale(sale);

      // 2. Deduct stock for each item
      for (const item of cartItems) {
        await updateStock(item.id, item.quantity);
      }

      // 3. Clear cart and show success
      clearCart();
      setStatus('success');
      onSuccess();
    } catch (err) {
      console.error('Failed to save sale:', err);
      setStatus('idle');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-lg overflow-hidden transform animate-in zoom-in-95 duration-200">
        
        {status === 'success' ? (
          <div className="p-8 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">Sale Complete!</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">The transaction has been recorded and stock updated.</p>
            </div>
            <button
              onClick={onClose}
              className="w-full py-4 px-6 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/30 active:scale-[0.98] transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">Complete Sale</h2>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 dark:text-slate-500 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-5">
              <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl flex items-center justify-between">
                <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider">Total Payable</span>
                <span className="text-2xl font-black text-indigo-700 dark:text-indigo-300">{total.toFixed(2)} BDT</span>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Customer Name</label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  placeholder="Guest Customer"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Amount Paid</label>
                  <input
                    type="number"
                    step="0.01"
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(parseFloat(e.target.value) || 0)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Payment Method</label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-transparent text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-indigo-500 outline-none transition-all cursor-pointer"
                  >
                    <option value="Cash" className="dark:bg-slate-800">Cash</option>
                    <option value="Card" className="dark:bg-slate-800">Card</option>
                    <option value="Mobile Banking" className="dark:bg-slate-800">Mobile Banking</option>
                  </select>
                </div>
              </div>

              <div className={`p-4 rounded-xl flex items-center justify-between transition-colors ${remainingBalance > 0 ? 'bg-amber-50 dark:bg-amber-900/20' : 'bg-emerald-50 dark:bg-emerald-900/20'}`}>
                <span className={`${remainingBalance > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'} font-semibold text-sm uppercase tracking-wider`}>
                  {remainingBalance > 0 ? 'Remaining Balance' : 'Change/Overpaid'}
                </span>
                <span className={`text-xl font-bold ${remainingBalance > 0 ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-700 dark:text-emerald-300'}`}>
                  {Math.abs(remainingBalance).toFixed(2)} BDT
                </span>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex-[2] py-3 px-4 rounded-xl font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/30 active:scale-[0.98] transition-all disabled:bg-slate-400"
                >
                  {status === 'submitting' ? 'Processing...' : 'Confirm Sale'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default SellModal;
