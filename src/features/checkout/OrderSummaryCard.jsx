import { COUNTY_SHIPPING_RATES, ESTIMATED_DELIVERY_DAYS } from '../../data/deliveryRates';
import { formatCurrency } from '../../utils/formatCurrency';

export default function OrderSummaryCard({ cartItems = [], selectedCounty }) {
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  
  // Calculate delivery fee dynamically based on selected county
  const shippingFee = selectedCounty
    ? (COUNTY_SHIPPING_RATES[selectedCounty] || COUNTY_SHIPPING_RATES.default)
    : 0;

  const estimatedDays = selectedCounty
    ? (ESTIMATED_DELIVERY_DAYS[selectedCounty] || ESTIMATED_DELIVERY_DAYS.default)
    : 'Select county to calculate';

  const total = subtotal + shippingFee;

  return (
    <aside aria-label="Order Summary" className="sticky top-20 rounded-xl bg-slate-900 p-6 border border-slate-800 space-y-6">
      <h2 className="text-lg font-semibold text-white border-b border-slate-800 pb-3">
        Order Summary
      </h2>

      {/* Item List Preview */}
      <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
        {cartItems.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span className="text-slate-300">
              {item.name} <strong className="text-slate-400">× {item.quantity}</strong>
            </span>
            <span className="text-white font-medium">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-800 pt-4 space-y-2 text-sm">
        <div className="flex justify-between text-slate-400">
          <span>Subtotal</span>
          <span className="text-white">{formatCurrency(subtotal)}</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span>Delivery Fee ({selectedCounty || 'Not set'})</span>
          <span className="text-white">
            {selectedCounty ? formatCurrency(shippingFee) : '—'}
          </span>
        </div>

        {selectedCounty && (
          <p className="text-xs text-emerald-400 bg-emerald-950/50 p-2 rounded border border-emerald-800/50 mt-1">
            🚚 Est. Shipping: <strong>{estimatedDays}</strong>
          </p>
        )}
      </div>

      <div className="border-t border-slate-800 pt-4 flex justify-between items-center">
        <span className="text-base font-semibold text-white">Total</span>
        <span className="text-xl font-bold text-emerald-400">
          {formatCurrency(total)}
        </span>
      </div>
    </aside>
  );
}