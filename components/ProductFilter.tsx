'use client';

import React, { useState, useEffect } from 'react';
import { useFilter } from './FilterProvider';
import { useRouter } from 'next/navigation';

const ProductFilter: React.FC = () => {
  const { state, dispatch } = useFilter();
  const router = useRouter();
  const [searchInput, setSearchInput] = useState(state.searchQuery);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== state.searchQuery) {
        dispatch({ type: 'SET_SEARCH_QUERY', payload: searchInput });
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, state.searchQuery, dispatch]);

  const handleCategoryChange = (category: string) => {
    dispatch({ type: 'SET_CATEGORY', payload: category });
  };

  const handlePriceRangeChange = (priceRange: string) => {
    dispatch({ type: 'SET_PRICE_RANGE', payload: priceRange });
  };

  const handleSortChange = (sortBy: string) => {
    dispatch({ type: 'SET_SORT_BY', payload: sortBy });
  };

  const handleSearchChange = (query: string) => {
    setSearchInput(query);
  };

  const handleReset = () => {
    dispatch({ type: 'RESET_FILTERS' });
    setSearchInput('');
    router.push('/products');
  };

  const handleApplyServerFilters = () => {
    router.refresh();
  };

  const categories = [
    'all',
    "men's clothing",
    "women's clothing",
    'electronics',
    'jewelery'
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-8 sticky top-24">
      <h2 className="text-xl font-light text-gray-900 mb-8 tracking-tight">Refine Your Search</h2>
      
      {/* Search */}
      <div className="mb-8">
        <label className="block text-sm font-light text-gray-500 mb-3 tracking-wide">
          Search
        </label>
        <input
          type="text"
          value={searchInput}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search products..."
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-300 text-gray-900 placeholder-gray-300 font-light transition-all text-sm bg-gray-50 focus:bg-white"
        />
      </div>

      {/* Category */}
      <div className="mb-8">
        <label className="block text-sm font-light text-gray-500 mb-3 tracking-wide">
          Category
        </label>
        <div className="space-y-2">
          {categories.map((category) => (
            <label 
              key={category}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="radio"
                name="category"
                value={category}
                checked={state.category === category}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-4 h-4 text-blue-500 border-gray-300 focus:ring-0 focus:ring-offset-0 cursor-pointer"
              />
              <span className="ml-3 text-sm font-light text-gray-600 group-hover:text-gray-900 transition-colors">
                {category === 'all'
                  ? 'All Categories'
                  : category.charAt(0).toUpperCase() + category.slice(1)}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <label className="block text-sm font-light text-gray-500 mb-3 tracking-wide">
          Price Range
        </label>
        <div className="space-y-2">
          {[
            { value: 'all', label: 'All Prices' },
            { value: '0-25', label: '$0 - $25' },
            { value: '25-50', label: '$25 - $50' },
            { value: '50-100', label: '$50 - $100' },
            { value: '100+', label: '$100+' }
          ].map((option) => (
            <label 
              key={option.value}
              className="flex items-center cursor-pointer group"
            >
              <input
                type="radio"
                name="priceRange"
                value={option.value}
                checked={state.priceRange === option.value}
                onChange={(e) => handlePriceRangeChange(e.target.value)}
                className="w-4 h-4 text-blue-500 border-gray-300 focus:ring-0 focus:ring-offset-0 cursor-pointer"
              />
              <span className="ml-3 text-sm font-light text-gray-600 group-hover:text-gray-900 transition-colors">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort By */}
      <div className="mb-8">
        <label className="block text-sm font-light text-gray-500 mb-3 tracking-wide">
          Sort By
        </label>
        <select
          value={state.sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-blue-300 text-gray-900 font-light transition-all appearance-none bg-gray-50 focus:bg-white cursor-pointer text-sm"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%239CA3AF'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 0.75rem center',
            backgroundSize: '1.25rem'
          }}
        >
          <option value="name">Name</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-100 my-8"></div>

      {/* Buttons */}
      <div className="space-y-3">
        <button
          onClick={handleApplyServerFilters}
          className="w-full text-blue-500 py-3 px-4 rounded-xl hover:bg-blue-50 transition-all font-light border border-blue-100 text-sm"
        >
          Apply Filters
        </button>
        
        <button
          onClick={handleReset}
          className="w-full text-gray-400 py-3 px-4 rounded-xl hover:bg-gray-50 hover:text-gray-600 transition-all font-light text-sm"
        >
          Clear All
        </button>
      </div>

      {/* Active Filters Summary */}
      <div className="mt-8 pt-8 border-t border-gray-100">
        <h3 className="font-light text-xs text-gray-400 mb-4 uppercase tracking-widest">Active Filters</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 font-light">Category</span>
            <span className="text-gray-900 font-light">
              {state.category === 'all' ? 'All' : state.category}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 font-light">Price</span>
            <span className="text-gray-900 font-light">
              {state.priceRange === 'all' ? 'All' : state.priceRange}
            </span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400 font-light">Sort</span>
            <span className="text-gray-900 font-light capitalize">
              {state.sortBy.replace('-', ' ')}
            </span>
          </div>
          {state.searchQuery && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400 font-light">Search</span>
              <span className="text-gray-900 font-light truncate ml-2 max-w-[120px]">
                "{state.searchQuery}"
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductFilter;