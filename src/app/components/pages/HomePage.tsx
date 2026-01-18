import { useMemo } from 'react';
import { motion } from 'motion/react';
import { useSearchStore } from '../../../store/searchStore';
import { mockHotels } from '../../../lib/mockData';
import { SearchBar } from '../search/SearchBar';
import { HotelFilters } from '../hotels/HotelFilters';
import { HotelCard } from '../hotels/HotelCard';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Grid3x3, List, SlidersHorizontal } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { Skeleton } from '../ui/skeleton';

export function HomePage() {
  const {
    destination,
    priceRange,
    rating,
    amenities,
    propertyType,
    sortBy,
    viewMode,
    setViewMode,
    setSortBy,
  } = useSearchStore();

  const filteredHotels = useMemo(() => {
    let filtered = mockHotels;

    // Filter by destination
    if (destination) {
      filtered = filtered.filter(
        (hotel) =>
          hotel.city.toLowerCase().includes(destination.toLowerCase()) ||
          hotel.location.toLowerCase().includes(destination.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (hotel) => hotel.pricePerNight >= priceRange[0] && hotel.pricePerNight <= priceRange[1]
    );

    // Filter by rating
    if (rating.length > 0) {
      const minRating = Math.min(...rating);
      filtered = filtered.filter((hotel) => hotel.rating >= minRating);
    }

    // Filter by amenities
    if (amenities.length > 0) {
      filtered = filtered.filter((hotel) =>
        amenities.every((amenity) => hotel.amenities.includes(amenity))
      );
    }

    // Filter by property type
    if (propertyType.length > 0) {
      filtered = filtered.filter((hotel) => propertyType.includes(hotel.propertyType));
    }

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.pricePerNight - b.pricePerNight);
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.pricePerNight - a.pricePerNight);
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'popularity') {
      filtered.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return filtered;
  }, [destination, priceRange, rating, amenities, propertyType, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[500px] w-full overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")' }}
        >
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            Find Your <span className="text-primary italic">Paradise</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-white/90 max-w-2xl font-light"
          >
            Discover extraordinary hotels and easier bookings for your next getaway.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-12">
        {/* Search Bar - Overlapping Hero */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="-mt-12 relative z-10 mb-12"
        >
          <SearchBar />
        </motion.div>

        <div className="flex gap-8">
          {/* Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <HotelFilters />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="text-sm text-gray-600">
                {filteredHotels.length} properties found
              </div>

              <div className="flex items-center gap-4">
                {/* Mobile Filter Button */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="sm" className="lg:hidden">
                      <SlidersHorizontal className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80">
                    <HotelFilters />
                  </SheetContent>
                </Sheet>

                {/* Sort */}
                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popularity">Popularity</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Rating</SelectItem>
                  </SelectContent>
                </Select>

                {/* View Mode */}
                <div className="flex border rounded-lg">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid3x3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Hotel Grid/List */}
            {filteredHotels.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                    : 'space-y-4'
                }
              >
                {filteredHotels.map((hotel) => (
                  <HotelCard key={hotel.id} hotel={hotel} viewMode={viewMode} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600">No hotels found matching your criteria</p>
                <p className="text-sm text-gray-500 mt-2">Try adjusting your filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
