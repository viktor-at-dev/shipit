import { useState } from 'react';

export default function Navbar({ 
  selectedCounty = 'Nairobi', 
  cartCount = 0, 
  onOpenLocationModal,
  onOpenCart 
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-md">
      {/* Top Banner: Location Quick-Indicator */}
      <div className="bg-emerald-700 px-4 py-1.5 text-xs text-emerald-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-1.5">
            <svg 
              aria-hidden="true" 
              className="h-4 w-4 text-emerald-200 shrink-0" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Delivering to: <strong className="font-semibold text-white">{selectedCounty}</strong></span>
          </div>
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="underline hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded px-1"
            aria-label="Change delivery county location"
          >
            Change Location
          </button>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav aria-label="Main Navigation" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-2">
            <a 
              href="#" 
              className="flex items-center gap-2 text-xl font-bold text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 rounded-md p-1"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950 font-black">
                S
              </span>
              <span>ShipIt</span>
            </a>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden flex-1 max-w-md md:block">
            <div className="relative">
              <input
                type="search"
                placeholder="Search products or categories..."
                className="w-full rounded-lg bg-slate-800 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 border border-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                aria-label="Search products"
              />
              <svg 
                aria-hidden="true"
                className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Action Icons (Cart & Mobile Menu Toggle) */}
          <div className="flex items-center gap-2">
            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label={`Shopping cart with ${cartCount} items`}
            >
              <svg 
                aria-hidden="true" 
                className="h-6 w-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-slate-950">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg p-2 text-slate-200 hover:bg-slate-800 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle main menu"
            >
              <svg 
                aria-hidden="true" 
                className="h-6 w-6" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Expandable Search Bar & Menu */}
        {isMobileMenuOpen && (
          <div className="border-t border-slate-800 pb-4 pt-3 md:hidden">
            <div className="px-2 pb-3">
              <input
                type="search"
                placeholder="Search products..."
                className="w-full rounded-lg bg-slate-800 py-2.5 pl-4 pr-4 text-sm text-white placeholder-slate-400 border border-slate-700 focus:border-emerald-500 focus:outline-none"
                aria-label="Mobile search products"
              />
            </div>
            <div className="flex flex-col gap-1 px-2 text-sm text-slate-300">
              <a href="#" className="rounded-md px-3 py-2.5 hover:bg-slate-800 hover:text-white">All Products</a>
              <a href="#" className="rounded-md px-3 py-2.5 hover:bg-slate-800 hover:text-white">Track Order</a>
              <button 
                onClick={onOpenLocationModal}
                className="text-left rounded-md px-3 py-2.5 text-emerald-400 hover:bg-slate-800"
              >
                Change County ({selectedCounty})
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}