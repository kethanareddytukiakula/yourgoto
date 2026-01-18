import { useSearchStore } from '@/store/searchStore';
import { Label } from '@/app/components/ui/label';
import { Slider } from '@/app/components/ui/slider';
import { Checkbox } from '@/app/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/app/components/ui/radio-group';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';

export function HotelFilters() {
  const {
    priceRange,
    setPriceRange,
    rating,
    setRating,
    amenities,
    setAmenities,
    propertyType,
    setPropertyType,
    resetFilters,
  } = useSearchStore();

  const toggleAmenity = (amenity: string) => {
    setAmenities(
      amenities.includes(amenity)
        ? amenities.filter((a) => a !== amenity)
        : [...amenities, amenity]
    );
  };

  const togglePropertyType = (type: string) => {
    setPropertyType(
      propertyType.includes(type)
        ? propertyType.filter((t) => t !== type)
        : [...propertyType, type]
    );
  };

  const toggleRating = (ratingValue: number) => {
    setRating(
      rating.includes(ratingValue)
        ? rating.filter((r) => r !== ratingValue)
        : [...rating, ratingValue]
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle>Filters</CardTitle>
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label className="mb-3 block">Price Range</Label>
          <Slider
            value={priceRange}
            onValueChange={(value) => setPriceRange(value as [number, number])}
            max={1500}
            step={50}
            className="mb-2"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>

        <div>
          <Label className="mb-3 block">Star Rating</Label>
          <div className="space-y-2">
            {[5, 4, 3].map((star) => (
              <div key={star} className="flex items-center space-x-2">
                <Checkbox
                  id={`rating-${star}`}
                  checked={rating.includes(star)}
                  onCheckedChange={() => toggleRating(star)}
                />
                <label htmlFor={`rating-${star}`} className="text-sm cursor-pointer">
                  {star}+ Stars
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label className="mb-3 block">Amenities</Label>
          <div className="space-y-2">
            {['WiFi', 'Pool', 'Parking', 'AC', 'Gym', 'Restaurant'].map((amenity) => (
              <div key={amenity} className="flex items-center space-x-2">
                <Checkbox
                  id={`amenity-${amenity}`}
                  checked={amenities.includes(amenity)}
                  onCheckedChange={() => toggleAmenity(amenity)}
                />
                <label htmlFor={`amenity-${amenity}`} className="text-sm cursor-pointer">
                  {amenity}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label className="mb-3 block">Property Type</Label>
          <div className="space-y-2">
            {['hotel', 'resort', 'apartment'].map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={propertyType.includes(type)}
                  onCheckedChange={() => togglePropertyType(type)}
                />
                <label htmlFor={`type-${type}`} className="text-sm cursor-pointer capitalize">
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
