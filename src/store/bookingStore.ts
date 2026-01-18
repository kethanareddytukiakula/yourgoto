import { create } from 'zustand';
import type { Booking } from '@/lib/mockData';

interface BookingState {
  bookings: Booking[];
  favorites: string[];
  recentlyViewed: string[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (bookingId: string) => void;
  addFavorite: (hotelId: string) => void;
  removeFavorite: (hotelId: string) => void;
  addRecentlyViewed: (hotelId: string) => void;
}

export const useBookingStore = create<BookingState>((set, get) => {
  // Load from localStorage
  const loadFromStorage = (key: string, defaultValue: any) => {
    if (typeof window === 'undefined') return defaultValue;
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  };

  const saveToStorage = (key: string, value: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(key, JSON.stringify(value));
    }
  };

  return {
    bookings: loadFromStorage('bookings', []),
    favorites: loadFromStorage('favorites', []),
    recentlyViewed: loadFromStorage('recentlyViewed', []),
    
    addBooking: (booking) => {
      const newBookings = [...get().bookings, booking];
      saveToStorage('bookings', newBookings);
      set({ bookings: newBookings });
    },
    
    cancelBooking: (bookingId) => {
      const newBookings = get().bookings.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' as const } : b
      );
      saveToStorage('bookings', newBookings);
      set({ bookings: newBookings });
    },
    
    addFavorite: (hotelId) => {
      const currentFavorites = get().favorites;
      if (!currentFavorites.includes(hotelId)) {
        const newFavorites = [...currentFavorites, hotelId];
        saveToStorage('favorites', newFavorites);
        set({ favorites: newFavorites });
      }
    },
    
    removeFavorite: (hotelId) => {
      const newFavorites = get().favorites.filter((id) => id !== hotelId);
      saveToStorage('favorites', newFavorites);
      set({ favorites: newFavorites });
    },
    
    addRecentlyViewed: (hotelId) => {
      const currentViewed = get().recentlyViewed;
      const newViewed = [
        hotelId,
        ...currentViewed.filter((id) => id !== hotelId),
      ].slice(0, 10);
      saveToStorage('recentlyViewed', newViewed);
      set({ recentlyViewed: newViewed });
    },
  };
});