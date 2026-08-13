import { useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CheckoutPage from './pages/CheckoutPage';

export default function App() {
  const [selectedCounty, setSelectedCounty] = useState('Nairobi');
  const [cartCount, setCartCount] = useState(3);
  const [currentView, setCurrentView] = useState('catalog'); // 'catalog' | 'checkout'

  const handleAddToCart = (product) => {
    setCartCount((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navbar */}
      <Navbar
        selectedCounty={selectedCounty}
        cartCount={cartCount}
        onOpenLocationModal={() => alert(`Location currently set to ${selectedCounty}`)}
        onOpenCart={() => setCurrentView('checkout')}
      />

      {/* Navigation View Switcher Bar */}
      <div className="bg-slate-900/80 border-b border-slate-800 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm">
          <div className="flex space-x-4">
            <button
              onClick={() => setCurrentView('catalog')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                currentView === 'catalog' ? 'bg-cyan-500/20 text-cyan-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
               Catalog Store
            </button>
            <button
              onClick={() => setCurrentView('checkout')}
              className={`px-3 py-1 rounded-lg transition-colors ${
                currentView === 'checkout' ? 'bg-cyan-500/20 text-cyan-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
               Checkout Page ({cartCount} items)
            </button>
          </div>
        </div>
      </div>

      {/* Main Page View */}
      <main className="flex-1">
        {currentView === 'catalog' ? (
          <HomePage selectedCounty={selectedCounty} onAddToCart={handleAddToCart} />
        ) : (
          <CheckoutPage />
        )}
      </main>
    </div>
  );
}