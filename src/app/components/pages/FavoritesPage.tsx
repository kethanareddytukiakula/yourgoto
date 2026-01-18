import { useBookingStore } from '@/store/bookingStore';
import { mockHotels } from '@/lib/mockData';
import { HotelCard } from '@/app/components/hotels/HotelCard';
import { Card, CardContent } from '@/app/components/ui/card';
import { Button } from '@/app/components/ui/button';
import { Heart } from 'lucide-react';

export function FavoritesPage() {
  const favorites = useBookingStore((state) => state.favorites);
  
  const favoriteHotels = mockHotels.filter((hotel) => favorites.includes(hotel.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl mb-8">My Favorites</h1>

      {favoriteHotels.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-12 text-center">
            <Heart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl mb-2">No favorites yet</h3>
            <p className="text-gray-600 mb-4">
              Start adding hotels to your favorites list
            </p>
            <Button onClick={() => (window.location.href = '/')}>Browse Hotels</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
