import React, { useEffect, useState } from 'react';
import { useIndexedDB } from '../hooks/useIndexedDB';

interface Sale {
  id: string;
  date: string;
  customerName: string;
  items: any[];
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  paymentMethod: string;
}

const SalesPage: React.FC = () => {
  const { getSales } = useIndexedDB();
  const [sales, setSales] = useState<Sale[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedSaleId, setExpandedSaleId] = useState<string | null>(null);

  useEffect(() => {
    const loadSales = async () => {
      try {
        const data = await getSales<Sale>();
        // Sort by date descending
        const sortedData = [...data].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        setSales(sortedData);
      } catch (err) {
        console.error('Failed to load sales:', err);
      } finally {
        setLoading(false);
      }
    };
    loadSales();
  }, [getSales]);

  if (loading) return <div className="text-center py-12 text-slate-500">Loading sales history...</div>;

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Sales History</h1>
          <p className="text-slate-500 dark:text-slate-400">View all completed sales records.</p>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Date</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Customer</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">Total</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-right">Paid</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Method</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {sales.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-slate-400 dark:text-slate-500 italic">
                    No sales records found.
                  </td>
                </tr>
              ) : (
                sales.map((sale) => (
                  <React.Fragment key={sale.id}>
                    <tr className="hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">
                      <td className="px-6 py-4 text-sm font-medium text-slate-800 dark:text-slate-200">
                        {new Date(sale.date).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-400 font-medium">
                        {sale.customerName}
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-slate-800 dark:text-slate-200">
                        {sale.totalAmount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right text-emerald-600 dark:text-emerald-400 font-bold">
                        {sale.paidAmount.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded text-xs font-bold bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 uppercase">
                          {sale.paymentMethod}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => setExpandedSaleId(expandedSaleId === sale.id ? null : sale.id)}
                          className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm font-bold"
                        >
                          {expandedSaleId === sale.id ? 'Hide Details' : 'View Details'}
                        </button>
                      </td>
                    </tr>
                    {expandedSaleId === sale.id && (
                      <tr className="bg-slate-50/80 dark:bg-slate-900/30">
                        <td colSpan={6} className="px-8 py-6">
                          <div className="space-y-4">
                            <h4 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Items Sold</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {sale.items.map((item, idx) => (
                                <div key={idx} className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 flex justify-between items-center shadow-sm">
                                  <div>
                                    <p className="font-bold text-slate-800 dark:text-slate-200">{item.name}</p>
                                    <p className="text-xs text-slate-500">{item.quantity} x {item.price.toFixed(2)} BDT</p>
                                  </div>
                                  <span className="font-black text-indigo-600 dark:text-indigo-400">
                                    {(item.quantity * item.price).toFixed(2)}
                                  </span>
                                </div>
                              ))}
                            </div>
                            {sale.remainingAmount > 0 && (
                              <div className="mt-4 text-sm p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 font-bold inline-block">
                                Note: This customer has a remaining balance of {sale.remainingAmount.toFixed(2)} BDT.
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SalesPage;
