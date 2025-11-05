'use client';

import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';

export interface Product {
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

export interface FilterState {
  category: string;
  priceRange: string;
  sortBy: string;
  searchQuery: string;
}

type FilterAction =
  | { type: 'SET_CATEGORY'; payload: string }
  | { type: 'SET_PRICE_RANGE'; payload: string }
  | { type: 'SET_SORT_BY'; payload: string }
  | { type: 'SET_SEARCH_QUERY'; payload: string }
  | { type: 'RESET_FILTERS' }
  | { type: 'UPDATE_FILTERS'; payload: Partial<FilterState> };

// Initial state
const initialState: FilterState = {
  category: 'all',
  priceRange: 'all',
  sortBy: 'name',
  searchQuery: '',
};

// Reducer function
const filterReducer = (state: FilterState, action: FilterAction): FilterState => {
  switch (action.type) {
    case 'SET_CATEGORY':
      return { ...state, category: action.payload };
    case 'SET_PRICE_RANGE':
      return { ...state, priceRange: action.payload };
    case 'SET_SORT_BY':
      return { ...state, sortBy: action.payload };
    case 'SET_SEARCH_QUERY':
      return { ...state, searchQuery: action.payload };
    case 'UPDATE_FILTERS':
      return { ...state, ...action.payload };
    case 'RESET_FILTERS':
      return initialState;
    default:
      return state;
  }
};

// Context
interface FilterContextType {
  state: FilterState;
  dispatch: React.Dispatch<FilterAction>;
  products: Product[];
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

// Provider component
interface FilterProviderProps {
  children: ReactNode;
  initialProducts: Product[];
  initialFilters?: Partial<FilterState>;
}

export const FilterProvider: React.FC<FilterProviderProps> = ({ 
  children, 
  initialProducts,
  initialFilters 
}) => {
  const [state, dispatch] = useReducer(filterReducer, {
    ...initialState,
    ...initialFilters
  });

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (state.category !== 'all') params.set('category', state.category);
    if (state.priceRange !== 'all') params.set('priceRange', state.priceRange);
    if (state.sortBy !== 'name') params.set('sortBy', state.sortBy);
    if (state.searchQuery) params.set('searchQuery', state.searchQuery);

    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.replaceState(null, '', newUrl);
  }, [state]);

  return (
    <FilterContext.Provider value={{ state, dispatch, products: initialProducts }}>
      {children}
    </FilterContext.Provider>
  );
};

// Hook to use the filter context
export const useFilter = () => {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilter must be used within a FilterProvider');
  }
  return context;
};