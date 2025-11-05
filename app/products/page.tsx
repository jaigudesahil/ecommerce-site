import React from 'react';
import { FilterProvider } from '../../components/FilterProvider';
import ProductFilter from '../../components/ProductFilter';
import ProductList from '../../components/ProductList';
import Navbar from '../../components/Navbar';
import { Product } from '../../components/FilterProvider';

interface SearchParams {
  category?: string;
  priceRange?: string;
  sortBy?: string;
  searchQuery?: string;
}

async function getProducts(searchParams: SearchParams): Promise<Product[]> {
  try {
    // Build query parameters for server-side filtering
    const queryParams = new URLSearchParams();
    
    if (searchParams.category && searchParams.category !== 'all') {
      queryParams.append('category', searchParams.category);
    }
    
    if (searchParams.sortBy) {
      // Map client sort values to API sort parameters
      const sortMap: { [key: string]: string } = {
        'price-low': 'asc',
        'price-high': 'desc',
        'rating': 'desc',
        'name': 'asc'
      };
      queryParams.append('sort', sortMap[searchParams.sortBy] || 'asc');
    }

    const apiUrl = `https://fakestoreapi.com/products${
      queryParams.toString() ? `?${queryParams.toString()}` : ''
    }`;

    console.log('Fetching from:', apiUrl); // Debug log

    const response = await fetch(apiUrl, {
      next: { 
        tags: ['products'] 
      }
    });
    
    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status}`);
    }
    
    let products: Product[] = await response.json();

    // Apply additional filters that FakeStoreAPI doesn't support
    if (searchParams.priceRange && searchParams.priceRange !== 'all') {
      products = products.filter(product => {
        switch (searchParams.priceRange) {
          case '0-25':
            return product.price <= 25;
          case '25-50':
            return product.price > 25 && product.price <= 50;
          case '50-100':
            return product.price > 50 && product.price <= 100;
          case '100+':
            return product.price > 100;
          default:
            return true;
        }
      });
    }

    // Apply search filter
    if (searchParams.searchQuery) {
      const query = searchParams.searchQuery.toLowerCase();
      products = products.filter(product =>
        product.title.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    }

    // Apply client-side sorting for fields not supported by API
    if (searchParams.sortBy) {
      products.sort((a, b) => {
        switch (searchParams.sortBy) {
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
    }

    // Limit to 20 products for consistency
    return products.slice(0, 20);
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

interface ProductsPageProps {
  searchParams: Promise<SearchParams>;
}

const ProductsPage: React.FC<ProductsPageProps> = async ({ searchParams }) => {
  const params = await searchParams;
  const products = await getProducts(params);

  return (
    <FilterProvider 
      initialProducts={products}
      initialFilters={{
        category: params.category || 'all',
        priceRange: params.priceRange || 'all',
        sortBy: params.sortBy || 'name',
        searchQuery: params.searchQuery || ''
      }}
    >
      <div className="min-h-screen bg-white">
        <Navbar />
        
        {/* Page Header */}
        <div className="bg-gray-50 py-16 border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-light text-gray-900 tracking-tight mb-3">
              All Products
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">        
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar with filters */}
            <div className="lg:col-span-1">
              <ProductFilter />
            </div>
            
            {/* Main content with product list */}
            <div className="lg:col-span-3">
              <ProductList />
            </div>
          </div>
        </div>
      </div>
    </FilterProvider>
  );
};

export default ProductsPage;