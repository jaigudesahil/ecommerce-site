'use client';

import React from 'react';
import { useFilter } from './FilterProvider';
import Link from "next/link";

const ProductList: React.FC = () => {
  const { state, products } = useFilter();

  // Client-side filtering for real-time updates
  const filteredProducts = products
    .filter(product => {
      // Filter by category
      if (state.category !== 'all' && product.category !== state.category) {
        return false;
      }

      // Filter by price range
      if (state.priceRange !== 'all') {
        switch (state.priceRange) {
          case '0-25':
            if (product.price > 25) return false;
            break;
          case '25-50':
            if (product.price <= 25 || product.price > 50) return false;
            break;
          case '50-100':
            if (product.price <= 50 || product.price > 100) return false;
            break;
          case '100+':
            if (product.price <= 100) return false;
            break;
        }
      }

      // Filter by search query
      if (state.searchQuery && 
          !product.title.toLowerCase().includes(state.searchQuery.toLowerCase()) &&
          !product.description.toLowerCase().includes(state.searchQuery.toLowerCase())) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      // Sort products
      switch (state.sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating.rate - a.rating.rate;
        case 'name':
        default:
          return a.title.localeCompare(b.title);
      }
    });

  return (
    <div>
      {/* Header */}
      <div className="mb-10">
        <p className="text-sm font-light text-gray-400 tracking-wide">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
        </p>
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-24">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gray-50 flex items-center justify-center">
            <svg 
              className="w-10 h-10 text-gray-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={1.5} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
          </div>
          <h3 className="text-xl font-light text-gray-900 mb-2">No products found</h3>
          <p className="text-gray-400 font-light text-sm">Try adjusting your filters or search terms</p>
        </div>
      ) : (
        /* Product Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Link  
              key={product.id}
              href={`/products/${product.id}`}
              className="bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group"
            >
              {/* Product Image */}
              <div className="h-72 bg-gray-50 overflow-hidden flex items-center justify-center p-10 relative">
                <div className="absolute inset-0 bg-linear-to-br from-gray-50 via-white to-gray-100 opacity-60"></div>
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-700 relative z-10"
                />
              </div>

              {/* Product Info */}
              <div className="p-6 flex-1 flex flex-col">
                {/* Category & Rating */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-400 font-light uppercase tracking-widest">
                    {product.category}
                  </span>
                  <div className="flex items-center space-x-1">
                    <svg className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-xs text-gray-500 font-light">
                      {product.rating.rate}
                    </span>
                  </div>
                </div>

                {/* Product Title */}
                <h3 className="text-base font-normal text-gray-900 mb-3 line-clamp-2 leading-relaxed min-h-12">
                  {product.title}
                </h3>

                {/* Product Description */}
                <p className="text-gray-400 text-sm mb-5 line-clamp-2 font-light leading-relaxed flex-1">
                  {product.description}
                </p>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-5 border-t border-gray-100 mt-auto">
                  <span className="text-2xl font-light text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-blue-500 text-sm font-light group-hover:text-blue-600 transition-colors flex items-center">
                    View
                    <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;