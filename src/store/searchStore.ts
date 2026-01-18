import { create } from 'zustand';

export interface SearchFilters {
  destination: string;
  checkIn: Date | undefined;
  checkOut: Date | undefined;
  guests: number;
  priceRange: [number, number];
  rating: number[];
  amenities: string[];
  propertyType: string[];
  sortBy: 'price-low' | 'price-high' | 'rating' | 'popularity';
}

interface SearchState extends SearchFilters {
  viewMode: 'grid' | 'list';
  setDestination: (destination: string) => void;
  setCheckIn: (date: Date | undefined) => void;
  setCheckOut: (date: Date | undefined) => void;
  setGuests: (guests: number) => void;
  setPriceRange: (range: [number, number]) => void;
  setRating: (rating: number[]) => void;
  setAmenities: (amenities: string[]) => void;
  setPropertyType: (types: string[]) => void;
  setSortBy: (sort: SearchFilters['sortBy']) => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  resetFilters: () => void;
}

const defaultFilters: SearchFilters = {
  destination: '',
  checkIn: undefined,
  checkOut: undefined,
  guests: 1,
  priceRange: [0, 1500],
  rating: [],
  amenities: [],
  propertyType: [],
  sortBy: 'popularity',
};

export const useSearchStore = create<SearchState>((set) => ({
  ...defaultFilters,
  viewMode: 'grid',
  
  setDestination: (destination) => set({ destination }),
  setCheckIn: (checkIn) => set({ checkIn }),
  setCheckOut: (checkOut) => set({ checkOut }),
  setGuests: (guests) => set({ guests }),
  setPriceRange: (priceRange) => set({ priceRange }),
  setRating: (rating) => set({ rating }),
  setAmenities: (amenities) => set({ amenities }),
  setPropertyType: (propertyType) => set({ propertyType }),
  setSortBy: (sortBy) => set({ sortBy }),
  setViewMode: (viewMode) => set({ viewMode }),
  resetFilters: () => set(defaultFilters),
}));
