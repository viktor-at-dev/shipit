import { useState } from 'react';
import Navbar from './components/Navbar';
import CheckoutPage from './pages/CheckoutPage';

export default function App() {
  const [selectedCounty, setSelectedCounty] = useState('Nairobi');
  const [cartCount, setCartCount] = useState(3);

  const handleOpenLocationModal = () => {
    alert(`Current location set to ${selectedCounty}. Location selector modal coming next!`);
  };

  const handleOpenCart = () => {
    alert('Cart drawer opened!');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Header */}
      <Navbar
        selectedCounty={selectedCounty}
        cartCount={cartCount}
        onOpenLocationModal={handleOpenLocationModal}
        onOpenCart={handleOpenCart}
      />

      {/* Main Content Area */}
      <div className="flex-1">
        <CheckoutPage />
      </div>
    </div>
  );
}