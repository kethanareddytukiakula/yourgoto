import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { mockHotels } from '@/lib/mockData';
import { useBookingStore } from '@/store/bookingStore';
import { useSearchStore } from '@/store/searchStore';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { Badge } from '@/app/components/ui/badge';
import { MapPin, Star, Users, Bed, ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

export function HotelDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const addRecentlyViewed = useBookingStore((state) => state.addRecentlyViewed);
  const { guests } = useSearchStore();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const hotel = mockHotels.find((h) => h.id === id);

  useEffect(() => {
    if (hotel) {
      addRecentlyViewed(hotel.id);
    }
  }, [hotel, addRecentlyViewed]);

  if (!hotel) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl mb-4">Hotel not found</h2>
        <Button onClick={() => navigate('/')}>Back to Search</Button>
      </div>
    );
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % hotel.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + hotel.images.length) % hotel.images.length);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Image Gallery */}
      <div className="mb-8 rounded-lg overflow-hidden relative h-96 bg-muted">
        <ImageWithFallback
          src={hotel.images[currentImageIndex]}
          alt={`${hotel.name} - Image ${currentImageIndex + 1}`}
          className="w-full h-full object-cover"
        />
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm hover:bg-accent p-2 rounded-full shadow-lg"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-card/80 backdrop-blur-sm hover:bg-accent p-2 rounded-full shadow-lg"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {hotel.images.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentImageIndex(index)}
              className={`w-2 h-2 rounded-full transition ${index === currentImageIndex ? 'bg-primary w-8' : 'bg-primary/50'
                }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-5 gap-4 mb-8">
        {hotel.images.map((img, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`relative rounded-lg overflow-hidden aspect-video border-2 transition ${index === currentImageIndex ? 'border-primary ring-2 ring-primary/50' : 'border-transparent hover:border-primary/50'
              }`}
          >
            <ImageWithFallback
              src={img}
              alt={`${hotel.name} thumbnail ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge>{hotel.propertyType}</Badge>
            </div>
            <h1 className="text-3xl mb-2">{hotel.name}</h1>
            <div className="flex items-center text-muted-foreground mb-4">
              <MapPin className="h-5 w-5 mr-2" />
              {hotel.location}
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center bg-primary/20 text-primary px-3 py-1 rounded">
                <Star className="h-5 w-5 fill-current mr-1" />
                <span>{hotel.rating}</span>
              </div>
              <span className="text-muted-foreground">
                ({hotel.reviewsCount} reviews)
              </span>
            </div>
          </div>

          {/* Description */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl mb-3">About this property</h2>
              <p className="text-muted-foreground">{hotel.description}</p>
            </CardContent>
          </Card>

          {/* Amenities */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {hotel.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Rooms */}
          <Card>
            <CardContent className="p-6">
              <h2 className="text-xl mb-4">Available Rooms</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room) => (
                  <div
                    key={room.id}
                    className="border rounded-lg p-4 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="text-lg mb-2">{room.name}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            Up to {room.capacity} guests
                          </div>
                          <div className="flex items-center gap-1">
                            <Bed className="h-4 w-4" />
                            {room.available} available
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {room.amenities.map((amenity) => (
                            <Badge key={amenity} variant="outline" className="text-xs">
                              {amenity}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="text-right ml-4">
                        <div className="text-2xl mb-2">${room.price}</div>
                        <div className="text-sm text-muted-foreground mb-3">per night</div>
                        <Button
                          onClick={() =>
                            navigate('/booking', {
                              state: { hotel, room },
                            })
                          }
                          disabled={room.available === 0}
                        >
                          {room.available === 0 ? 'Sold Out' : 'Book Now'}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="text-sm text-muted-foreground mb-1">Price starts from</div>
              <div className="text-3xl mb-1">${hotel.pricePerNight}</div>
              <div className="text-sm text-muted-foreground mb-6">per night</div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Guests</span>
                  <span>{guests}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Property Type</span>
                  <span className="capitalize">{hotel.propertyType}</span>
                </div>
              </div>

              <Button className="w-full" size="lg" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                View Rooms
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div >
  );
}