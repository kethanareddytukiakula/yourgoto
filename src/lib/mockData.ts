export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  pricePerNight: number;
  rating: number;
  reviewsCount: number;
  images: string[];
  amenities: string[];
  propertyType: 'hotel' | 'resort' | 'apartment';
  description: string;
  rooms: Room[];
}

export interface Room {
  id: string;
  name: string;
  price: number;
  capacity: number;
  available: number;
  amenities: string[];
}

export interface Booking {
  id: string;
  hotelId: string;
  hotelName: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'upcoming' | 'past' | 'cancelled';
  createdAt: string;
}

// Simple hotels array for easier access
export const hotels = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    city: 'New York',
    pricePerNight: 250,
    rating: 4.5,
    reviewsCount: 1240,
    amenities: ['WiFi', 'Pool', 'Parking', 'AC', 'Gym', 'Restaurant'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    name: 'Beachfront Resort',
    city: 'Miami',
    pricePerNight: 350,
    rating: 4.8,
    reviewsCount: 890,
    amenities: ['WiFi', 'Pool', 'Beach Access', 'AC', 'Spa', 'Restaurant'],
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    name: 'Mountain Lodge',
    city: 'Aspen',
    pricePerNight: 420,
    rating: 4.7,
    reviewsCount: 678,
    amenities: ['WiFi', 'Fireplace', 'Parking', 'AC', 'Ski Storage'],
    image: 'https://images.unsplash.com/photo-1518733057094-95b53143d2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '4',
    name: 'City Center Hotel',
    city: 'Los Angeles',
    pricePerNight: 220,
    rating: 4.3,
    reviewsCount: 1089,
    amenities: ['WiFi', 'Pool', 'Parking', 'AC', 'Business Center'],
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '5',
    name: 'Tropical Paradise Resort',
    city: 'Honolulu',
    pricePerNight: 480,
    rating: 4.9,
    reviewsCount: 2134,
    amenities: ['WiFi', 'Pool', 'Beach Access', 'AC', 'Spa', 'Restaurant', 'Bar'],
    image: 'https://images.unsplash.com/photo-1576354302919-96748cb8299e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '6',
    name: 'Luxury Suites Beverly Hills',
    city: 'Los Angeles',
    pricePerNight: 650,
    rating: 4.9,
    reviewsCount: 987,
    amenities: ['WiFi', 'Pool', 'Parking', 'AC', 'Spa', 'Restaurant', 'Concierge'],
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const mockHotels: Hotel[] = [
  {
    id: '1',
    name: 'Grand Plaza Hotel',
    location: 'Downtown, New York',
    city: 'New York',
    pricePerNight: 250,
    rating: 4.5,
    reviewsCount: 1240,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Luxury lobby
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Room
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Pool/Bar
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Details
    ],
    amenities: ['WiFi', 'Pool', 'Parking', 'AC', 'Gym', 'Restaurant'],
    propertyType: 'hotel',
    description: 'Experience luxury in the heart of New York City at our grand plaza hotel. Features stunning city views and world-class dining.',
    rooms: [
      { id: 'r1', name: 'Standard Room', price: 250, capacity: 2, available: 5, amenities: ['WiFi', 'AC'] },
      { id: 'r2', name: 'Deluxe Suite', price: 450, capacity: 4, available: 3, amenities: ['WiFi', 'AC', 'Mini Bar'] }
    ]
  },
  {
    id: '2',
    name: 'Beachfront Resort',
    location: 'Miami Beach, Florida',
    city: 'Miami',
    pricePerNight: 350,
    rating: 4.8,
    reviewsCount: 890,
    images: [
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Resort Exterior
      'https://images.unsplash.com/photo-1571896349842-6e53ce41e8f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Room
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Pool
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Beach
    ],
    amenities: ['WiFi', 'Pool', 'Beach Access', 'AC', 'Spa', 'Restaurant'],
    propertyType: 'resort',
    description: 'Relax on pristine beaches at our luxurious beachfront resort. Direct ocean access and infinity pools.',
    rooms: [
      { id: 'r3', name: 'Ocean View Room', price: 350, capacity: 2, available: 8, amenities: ['WiFi', 'AC', 'Balcony'] },
      { id: 'r4', name: 'Beach Villa', price: 650, capacity: 6, available: 2, amenities: ['WiFi', 'AC', 'Private Pool'] }
    ]
  },
  {
    id: '3',
    name: 'Urban Apartments',
    location: 'SoHo, New York',
    city: 'New York',
    pricePerNight: 180,
    rating: 4.2,
    reviewsCount: 456,
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Apartment Living Room
      'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Kitchen
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Bedroom
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Interior
    ],
    amenities: ['WiFi', 'Kitchen', 'Parking', 'AC'],
    propertyType: 'apartment',
    description: 'Modern apartments in the trendy SoHo district. Fully furnished with designer interiors.',
    rooms: [
      { id: 'r5', name: '1 Bedroom Apartment', price: 180, capacity: 2, available: 4, amenities: ['WiFi', 'Kitchen'] },
      { id: 'r6', name: '2 Bedroom Apartment', price: 280, capacity: 4, available: 2, amenities: ['WiFi', 'Kitchen', 'Washer'] }
    ]
  },
  {
    id: '4',
    name: 'Mountain Lodge',
    location: 'Aspen, Colorado',
    city: 'Aspen',
    pricePerNight: 420,
    rating: 4.7,
    reviewsCount: 678,
    images: [
      'https://images.unsplash.com/photo-1518733057094-95b53143d2a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Fireplace
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Mountain
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Cabin
      'https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Snow
    ],
    amenities: ['WiFi', 'Fireplace', 'Parking', 'AC', 'Ski Storage'],
    propertyType: 'resort',
    description: 'Cozy mountain retreat with stunning alpine views. Perfect for ski trips and winter getaways.',
    rooms: [
      { id: 'r7', name: 'Mountain View Room', price: 420, capacity: 2, available: 6, amenities: ['WiFi', 'Fireplace'] },
      { id: 'r8', name: 'Family Suite', price: 620, capacity: 5, available: 3, amenities: ['WiFi', 'Fireplace', 'Kitchen'] }
    ]
  },
  {
    id: '5',
    name: 'City Center Hotel',
    location: 'Los Angeles, California',
    city: 'Los Angeles',
    pricePerNight: 220,
    rating: 4.3,
    reviewsCount: 1089,
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Hallway
      'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // City
      'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Meeting
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Bedroom
    ],
    amenities: ['WiFi', 'Pool', 'Parking', 'AC', 'Business Center'],
    propertyType: 'hotel',
    description: 'Perfect for business and leisure in downtown LA. Close to convention center and entertainment.',
    rooms: [
      { id: 'r9', name: 'Business Room', price: 220, capacity: 2, available: 10, amenities: ['WiFi', 'AC', 'Desk'] },
      { id: 'r10', name: 'Executive Suite', price: 380, capacity: 3, available: 5, amenities: ['WiFi', 'AC', 'Office'] }
    ]
  },
  {
    id: '6',
    name: 'Tropical Paradise Resort',
    location: 'Honolulu, Hawaii',
    city: 'Honolulu',
    pricePerNight: 480,
    rating: 4.9,
    reviewsCount: 2134,
    images: [
      'https://images.unsplash.com/photo-1576354302919-96748cb8299e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Drink
      'https://images.unsplash.com/photo-1544148103-0773bf10d330?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Pool
      'https://images.unsplash.com/photo-1563911302283-d2bc129e7c1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Palm
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Room
    ],
    amenities: ['WiFi', 'Pool', 'Beach Access', 'AC', 'Spa', 'Restaurant', 'Bar'],
    propertyType: 'resort',
    description: 'Paradise awaits at our stunning Hawaiian resort. The ultimate tropical getaway.',
    rooms: [
      { id: 'r11', name: 'Garden View Room', price: 480, capacity: 2, available: 7, amenities: ['WiFi', 'AC'] },
      { id: 'r12', name: 'Ocean Front Suite', price: 780, capacity: 4, available: 4, amenities: ['WiFi', 'AC', 'Jacuzzi'] }
    ]
  },
  {
    id: '7',
    name: 'Budget Inn',
    location: 'Las Vegas, Nevada',
    city: 'Las Vegas',
    pricePerNight: 120,
    rating: 3.8,
    reviewsCount: 534,
    images: [
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Room
      'https://images.unsplash.com/photo-1520483602335-3b2824e61f2c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Hotel
      'https://images.unsplash.com/photo-1629814249159-e1ec430d4a94?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // Vegas
    ],
    amenities: ['WiFi', 'Parking', 'AC'],
    propertyType: 'hotel',
    description: 'Affordable accommodation near the Vegas strip. Clean, comfortable, and convenient.',
    rooms: [
      { id: 'r13', name: 'Standard Room', price: 120, capacity: 2, available: 15, amenities: ['WiFi', 'AC'] },
      { id: 'r14', name: 'Double Room', price: 160, capacity: 4, available: 8, amenities: ['WiFi', 'AC'] }
    ]
  },
  {
    id: '8',
    name: 'Luxury Suites',
    location: 'Beverly Hills, California',
    city: 'Los Angeles',
    pricePerNight: 650,
    rating: 4.9,
    reviewsCount: 987,
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Luxury Room
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Bathroom
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80', // Living
      'https://images.unsplash.com/photo-1589835783305-64903328e469?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'  // View
    ],
    amenities: ['WiFi', 'Pool', 'Parking', 'AC', 'Spa', 'Restaurant', 'Concierge'],
    propertyType: 'hotel',
    description: 'Ultimate luxury in the heart of Beverly Hills. Bespoke service and exquisite design.',
    rooms: [
      { id: 'r15', name: 'Deluxe Room', price: 650, capacity: 2, available: 3, amenities: ['WiFi', 'AC', 'Butler Service'] },
      { id: 'r16', name: 'Presidential Suite', price: 1200, capacity: 4, available: 1, amenities: ['WiFi', 'AC', 'Private Chef'] }
    ]
  }
];

// Simulate auth API
export const authAPI = {
  login: async (email: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Mock validation
    if (email && password.length >= 6) {
      const user = {
        id: '1',
        email,
        name: email.split('@')[0],
        token: `mock_jwt_${Date.now()}`
      };
      return { success: true, user };
    }

    throw new Error('Invalid credentials');
  },

  signup: async (email: string, password: string, name: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));

    if (email && password.length >= 6 && name) {
      const user = {
        id: Date.now().toString(),
        email,
        name,
        token: `mock_jwt_${Date.now()}`
      };
      return { success: true, user };
    }

    throw new Error('Invalid data');
  }
};
