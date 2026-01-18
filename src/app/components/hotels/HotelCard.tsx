import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Hotel } from '../../../lib/mockData';
import { useBookingStore } from '../../../store/bookingStore';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Heart, MapPin, Star, Wifi, Car, Utensils } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { cn } from '../ui/utils';

interface HotelCardProps {
  hotel: Hotel;
  viewMode?: 'grid' | 'list';
}

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="h-4 w-4" />,
  Parking: <Car className="h-4 w-4" />,
  Restaurant: <Utensils className="h-4 w-4" />,
};

export function HotelCard({ hotel, viewMode = 'grid' }: HotelCardProps) {
  const { favorites, addFavorite, removeFavorite } = useBookingStore();
  const isFavorite = favorites.includes(hotel.id);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isFavorite) {
      removeFavorite(hotel.id);
    } else {
      addFavorite(hotel.id);
    }
  };

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.98 }}
      >
        <Link to={`/hotel/${hotel.id}`}>
          <motion.div
            whileHover={{ boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)' }}
            transition={{ duration: 0.3 }}
          >
            <Card className="overflow-hidden hover:shadow-lg transition cursor-pointer">
              <div className="flex">
                <div className="w-64 h-48 flex-shrink-0 relative">
                  <ImageWithFallback
                    src={hotel.images[0] || 'https://picsum.photos/800/600?random=1'}
                    alt={hotel.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={toggleFavorite}
                    className="absolute top-2 right-2 p-2 bg-card/80 backdrop-blur-sm rounded-full shadow hover:bg-accent"
                  >
                    <Heart
                      className={cn('h-5 w-5', isFavorite && 'fill-red-500 text-red-500')}
                    />
                  </button>
                </div>
                <CardContent className="flex-1 p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-xl mb-1">{hotel.name}</h3>
                      <div className="flex items-center text-sm text-muted-foreground mb-3">
                        <MapPin className="h-4 w-4 mr-1" />
                        {hotel.location}
                      </div>
                      <div className="flex items-center mb-3">
                        <div className="flex items-center bg-primary/20 text-primary px-2 py-1 rounded">
                          <Star className="h-4 w-4 fill-current mr-1" />
                          <span>{hotel.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground ml-2">
                          ({hotel.reviewsCount} reviews)
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {hotel.amenities.slice(0, 4).map((amenity) => (
                          <Badge key={amenity} variant="secondary" className="flex items-center gap-1">
                            {amenityIcons[amenity]}
                            {amenity}
                          </Badge>
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">{hotel.description}</p>
                    </div>
                    <div className="text-right ml-4">
                      <div className="text-sm text-muted-foreground">Starting from</div>
                      <div className="text-2xl">${hotel.pricePerNight}</div>
                      <div className="text-sm text-muted-foreground">per night</div>
                      <Button className="mt-3">View Details</Button>
                    </div>
                  </div>
                </CardContent>
              </div>
            </Card>
          </motion.div>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link to={`/hotel/${hotel.id}`}>
        <motion.div
          whileHover={{ boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)' }}
          transition={{ duration: 0.3 }}
        >
          <Card className="overflow-hidden hover:shadow-lg transition cursor-pointer">
            <div className="relative h-48">
              <ImageWithFallback
                src={hotel.images[0] || 'https://picsum.photos/800/600?random=1'}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={toggleFavorite}
                className="absolute top-2 right-2 p-2 bg-card/80 backdrop-blur-sm rounded-full shadow hover:bg-accent"
              >
                <Heart
                  className={cn('h-5 w-5', isFavorite && 'fill-red-500 text-red-500')}
                />
              </button>
              <Badge className="absolute bottom-2 left-2">{hotel.propertyType}</Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="text-lg mb-1">{hotel.name}</h3>
              <div className="flex items-center text-sm text-muted-foreground mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                {hotel.location}
              </div>
              <div className="flex items-center mb-3">
                <div className="flex items-center bg-primary/20 text-primary px-2 py-1 rounded text-sm">
                  <Star className="h-3 w-3 fill-current mr-1" />
                  <span>{hotel.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground ml-2">
                  ({hotel.reviewsCount} reviews)
                </span>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {hotel.amenities.slice(0, 3).map((amenity) => (
                  <Badge key={amenity} variant="outline" className="text-xs">
                    {amenity}
                  </Badge>
                ))}
              </div>
              <div className="flex justify-between items-center pt-3 border-t">
                <div>
                  <div className="text-sm text-muted-foreground">From</div>
                  <div className="text-xl">${hotel.pricePerNight}</div>
                </div>
                <Button size="sm">View</Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </Link>
    </motion.div>
  );
}