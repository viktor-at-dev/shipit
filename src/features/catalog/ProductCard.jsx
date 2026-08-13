import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group relative bg-slate-900 rounded-2xl border border-slate-800 hover:border-slate-700 overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/5 flex flex-col">
      {/* Image Container with Hover Zoom */}
      <div className="relative aspect-square w-full overflow-hidden bg-slate-950">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Badge Overlay */}
        {product.tag && (
          <span className="absolute top-3 left-3 bg-cyan-500/90 backdrop-blur-md text-slate-950 text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            {product.tag}
          </span>
        )}

        {/* Quick Delivery Tag */}
        <span className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-slate-300 text-xs px-2.5 py-1 rounded-lg border border-slate-700/50">
          ⚡ {product.deliveryTime}
        </span>
      </div>

      {/* Content Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-cyan-400 uppercase tracking-wider">
            {product.category}
          </p>
          <h3 className="font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>

        {/* Rating & Price Section */}
        <div className="pt-2 border-t border-slate-800/80 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1 text-amber-400 text-xs font-semibold">
              <span>★</span>
              <span>{product.rating}</span>
              <span className="text-slate-500 font-normal">({product.reviewsCount})</span>
            </div>
            <p className="text-lg font-bold text-slate-100">
              KES {product.price.toLocaleString()}
            </p>
          </div>

          {/* Action Button */}
          <button
            onClick={() => onAddToCart(product)}
            disabled={!product.inStock}
            className={`w-full py-2.5 px-4 rounded-xl font-medium text-sm transition-all duration-200 flex items-center justify-center space-x-2 ${
              product.inStock
                ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20 active:scale-[0.98]'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
            }`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}