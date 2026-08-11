import { useState } from 'react';
import DeliveryAddressStep from '../features/checkout/DeliveryAddressStep';
import OrderSummaryCard from '../features/checkout/OrderSummaryCard';

// Sample MVP cart items
const SAMPLE_CART = [
  { id: 1, name: 'Wireless Headphones', price: 3500, quantity: 1 },
  { id: 2, name: 'USB-C Fast Charger', price: 1200, quantity: 2 },
];

export default function CheckoutPage() {
  const [activeStep, setActiveStep] = useState(1); // 1 = Address, 2 = Payment
  const [deliveryData, setDeliveryData] = useState({
    fullName: '',
    phone: '',
    county: 'Nairobi',
    subCounty: 'Westlands',
    streetAddress: '',
  });

  const updateDeliveryData = (field, value) => {
    setDeliveryData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <main className="min-h-[calc(100dvh-4rem)] bg-slate-950 text-slate-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          Checkout
        </h1>

        {/* 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Multi-Step Forms (7 Cols on Desktop) */}
          <div className="lg:col-span-7 space-y-6">
            {activeStep === 1 ? (
              <DeliveryAddressStep
                deliveryData={deliveryData}
                updateDeliveryData={updateDeliveryData}
                onNext={() => setActiveStep(2)}
              />
            ) : (
              <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 space-y-4">
                <h2 className="text-xl font-semibold text-white">Payment Step</h2>
                <p className="text-sm text-slate-400">
                  Paying via M-Pesa to phone: <strong className="text-emerald-400">{deliveryData.phone}</strong>
                </p>
                <button
                  type="button"
                  onClick={() => setActiveStep(1)}
                  className="text-xs text-slate-400 underline"
                >
                  ← Edit Delivery Details
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Sticky Order Summary (5 Cols on Desktop) */}
          <div className="lg:col-span-5">
            <OrderSummaryCard
              cartItems={SAMPLE_CART}
              selectedCounty={deliveryData.county}
            />
          </div>

        </div>
      </div>
    </main>
  );
}