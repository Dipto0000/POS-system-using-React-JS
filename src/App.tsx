import { useState } from 'react';
import TopBar from './components/TopBar';
import POSPage from './pages/POSPage';
import ProductsPage from './pages/ProductsPage';
import SalesPage from './pages/SalesPage';
import './App.css';

function App() {
  const [view, setView] = useState('pos');

  const renderView = () => {
    switch (view) {
      case 'pos':
        return <POSPage />;
      case 'products':
        return <ProductsPage />;
      case 'sales':
        return <SalesPage />;
      default:
        return <POSPage />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-300 text-slate-900 dark:text-slate-100">
      <TopBar currentView={view} setView={setView} />
      
      <main className="container mx-auto px-4 py-8">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {renderView()}
        </div>
      </main>

      <footer className="py-8 text-center text-slate-400 dark:text-slate-600 text-sm">
        <p>© 2026 Offline POS System • Built by Shahriar Ahmed</p>
      </footer>
    </div>
  );
}

export default App;
