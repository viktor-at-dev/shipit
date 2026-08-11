import { useState } from 'react';
import CountySelector from './CountySelector';

export default function DeliveryAddressStep({ 
  deliveryData, 
  updateDeliveryData, 
  onNext 
}) {
  const [errors, setErrors] = useState({});

  const validateAndProceed = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!deliveryData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!deliveryData.phone.trim()) newErrors.phone = 'Phone number is required for delivery SMS';
    if (!deliveryData.county) newErrors.county = 'Please select a delivery county';
    if (!deliveryData.subCounty) newErrors.subCounty = 'Please select a sub-county';
    if (!deliveryData.streetAddress.trim()) newErrors.streetAddress = 'Building name or landmark is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onNext();
  };

  return (
    <form onSubmit={validateAndProceed} className="space-y-6 bg-slate-900 p-6 rounded-xl border border-slate-800">
      <h2 className="text-xl font-semibold text-white border-b border-slate-800 pb-3">
        Delivery Information
      </h2>

      {/* Recipient Details */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="full-name" className="block text-sm font-medium text-slate-200 mb-1">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            id="full-name"
            type="text"
            value={deliveryData.fullName}
            onChange={(e) => updateDeliveryData('fullName', e.target.value)}
            placeholder="e.g. Victor Njoroge"
            className="w-full rounded-lg bg-slate-800 py-3 px-4 text-white border border-slate-700 text-sm focus:outline-none focus:ring-2 focus:border-emerald-500 focus:ring-emerald-500/20 min-h-[44px]"
          />
          {errors.fullName && <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-200 mb-1">
            Phone Number (for M-Pesa / Shipping Updates) <span className="text-red-400">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            value={deliveryData.phone}
            onChange={(e) => updateDeliveryData('phone', e.target.value)}
            placeholder="07XX XXX XXX"
            className="w-full rounded-lg bg-slate-800 py-3 px-4 text-white border border-slate-700 text-sm focus:outline-none focus:ring-2 focus:border-emerald-500 focus:ring-emerald-500/20 min-h-[44px]"
          />
          {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
        </div>
      </div>

      {/* County & Sub-County Selector */}
      <CountySelector
        selectedCounty={deliveryData.county}
        setSelectedCounty={(val) => updateDeliveryData('county', val)}
        selectedSubCounty={deliveryData.subCounty}
        setSelectedSubCounty={(val) => updateDeliveryData('subCounty', val)}
        error={errors.county || errors.subCounty}
      />

      {/* Street / Landmark / House Number */}
      <div>
        <label htmlFor="street-address" className="block text-sm font-medium text-slate-200 mb-1">
          Specific Address / Nearby Landmark <span className="text-red-400">*</span>
        </label>
        <input
          id="street-address"
          type="text"
          value={deliveryData.streetAddress}
          onChange={(e) => updateDeliveryData('streetAddress', e.target.value)}
          placeholder="e.g. House 12, Opposite Shell Station, Westlands Rd"
          className="w-full rounded-lg bg-slate-800 py-3 px-4 text-white border border-slate-700 text-sm focus:outline-none focus:ring-2 focus:border-emerald-500 focus:ring-emerald-500/20 min-h-[44px]"
        />
        {errors.streetAddress && <p className="text-xs text-red-400 mt-1">{errors.streetAddress}</p>}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-3.5 px-6 rounded-lg transition-colors min-h-[44px] focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900"
      >
        Proceed to Payment
      </button>
    </form>
  );
}