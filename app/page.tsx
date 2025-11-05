'use client';

import { FC, useEffect, useState } from 'react';
import Navbar from '../components/Navbar';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const HomePage: FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const response = await fetch('https://fakestoreapi.com/products?limit=20');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
        }
        
        const productsData: Product[] = await response.json();
        setProducts(productsData);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to fetch products. Please try again later.';
        setError(errorMessage);
        console.error('Error fetching products:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Format category title for display
  const formatCategory = (category: string): string => {
    return category
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  // Loading state
  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white flex items-center justify-center pt-16">
          <div className="text-center">
            {/* Minimalist Circular Ring Spinner */}
            <div className="relative w-12 h-12 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full border-2 border-gray-100"></div>
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-400 animate-spin"></div>
            </div>
            <p className="text-sm text-gray-400 font-light tracking-wide">Loading...</p>
          </div>
        </div>
      </>
    );
  }

  // Error state
  if (error) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-white flex items-center justify-center pt-16">
          <div className="text-center max-w-md mx-auto">
            <div className="text-gray-300 text-6xl mb-4">⚠️</div>
            <h2 className="text-xl font-light text-gray-900 mb-2">Something went wrong</h2>
            <p className="text-gray-400 mb-4 font-light">{error}</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 text-blue-500 border border-blue-100 rounded-lg hover:bg-blue-50 transition-colors font-light"
            >
              Try Again
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-red-50 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-red-200 opacity-30 rounded-l-full transform translate-x-1/4"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-light text-gray-900 mb-6 tracking-tight">Welcome</h1>
          <p className="text-lg md:text-xl text-gray-900 max-w-2xl mx-auto font-light">
            Discover curated products designed for modern living
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-3 tracking-tight">Featured Products</h2>
          <p className="text-gray-500 font-light">Handpicked items for you</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group border border-gray-100"
            >
              <div className="h-64 bg-gray-50 overflow-hidden flex items-center justify-center p-8 relative">
                <div className="absolute inset-0 bg-linear-to-br from-gray-100 to-gray-50"></div>
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500 relative z-10"
                />
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-400 font-light uppercase tracking-widest">
                    {formatCategory(product.category)}
                  </span>
                  <div className="flex items-center">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className="text-xs text-gray-400 ml-1 font-light">
                      {product.rating.rate}
                    </span>
                  </div>
                </div>
                
                <h3 className="text-base font-normal text-gray-900 mb-3 line-clamp-2 flex-1 leading-relaxed">
                  {product.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1 font-light leading-relaxed">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                  <span className="text-2xl font-light text-gray-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <button className="text-blue-500 px-5 py-2 rounded-lg hover:bg-blue-50 transition-colors text-sm font-light border border-blue-100">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <footer className=" pt-16 border-gray-100">
          <div className="text-center">
            <div className="flex justify-center space-x-8 mb-8">
              <a href="#" className="text-sm text-gray-400 hover:text-gray-900 transition-colors font-light">About</a>
              <a href="#" className="text-sm text-gray-400 hover:text-gray-900 transition-colors font-light">Shop</a>
              <a href="#" className="text-sm text-gray-400 hover:text-gray-900 transition-colors font-light">Contact</a>
              <a href="#" className="text-sm text-gray-400 hover:text-gray-900 transition-colors font-light">Privacy</a>
            </div>
            <p className="text-xs text-gray-400 font-light">© 2025 Store. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;