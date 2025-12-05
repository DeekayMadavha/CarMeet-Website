// Location Service for geocoding and distance calculations
// Using OpenCage Geocoding API (free tier: 2,500 requests/day)
// Get your free API key at: https://opencagedata.com/api

const OPENCAGE_API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your API key
const OPENCAGE_API_URL = 'https://api.opencagedata.com/geocode/v1/json';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface LocationResult {
  coordinates: Coordinates;
  formattedAddress: string;
  city?: string;
  state?: string;
  country?: string;
}

// Mock coordinates for demo purposes (used when API key is not set)
const MOCK_LOCATIONS: Record<string, Coordinates> = {
  // US Cities
  'los angeles': { lat: 34.0522, lng: -118.2437 },
  'los angeles, ca': { lat: 34.0522, lng: -118.2437 },
  'san francisco': { lat: 37.7749, lng: -122.4194 },
  'san francisco, ca': { lat: 37.7749, lng: -122.4194 },
  'miami': { lat: 25.7617, lng: -80.1918 },
  'miami, fl': { lat: 25.7617, lng: -80.1918 },
  'new york': { lat: 40.7128, lng: -74.0060 },
  'new york, ny': { lat: 40.7128, lng: -74.0060 },
  'chicago': { lat: 41.8781, lng: -87.6298 },
  'chicago, il': { lat: 41.8781, lng: -87.6298 },
  'austin': { lat: 30.2672, lng: -97.7431 },
  'austin, tx': { lat: 30.2672, lng: -97.7431 },
  // US States
  'california': { lat: 36.7783, lng: -119.4179 },
  'florida': { lat: 27.9944, lng: -81.7603 },
  'texas': { lat: 31.9686, lng: -99.9018 },
  'illinois': { lat: 40.6331, lng: -89.3985 },
  'new york state': { lat: 43.2994, lng: -74.2179 },
  // South Africa
  'gauteng': { lat: -26.2041, lng: 28.0473 },
  'johannesburg': { lat: -26.2041, lng: 28.0473 },
  'pretoria': { lat: -25.7479, lng: 28.2293 },
  'cape town': { lat: -33.9249, lng: 18.4241 },
  'durban': { lat: -29.8587, lng: 31.0218 },
  'south africa': { lat: -30.5595, lng: 22.9375 },
  // Additional regions
  'ca': { lat: 36.7783, lng: -119.4179 },
  'fl': { lat: 27.9944, lng: -81.7603 },
  'tx': { lat: 31.9686, lng: -99.9018 },
  'il': { lat: 40.6331, lng: -89.3985 },
  'ny': { lat: 43.2994, lng: -74.2179 },
};

// Geocode a location string to coordinates using OpenCage API
export const geocodeLocation = async (locationQuery: string): Promise<LocationResult | null> => {
  if (!locationQuery || locationQuery.trim() === '') {
    return null;
  }

  // If API key is not set, use mock data
  if (OPENCAGE_API_KEY === 'YOUR_API_KEY_HERE') {
    return geocodeLocationMock(locationQuery);
  }

  try {
    const response = await fetch(
      `${OPENCAGE_API_URL}?q=${encodeURIComponent(locationQuery)}&key=${OPENCAGE_API_KEY}&limit=1`
    );

    if (!response.ok) {
      console.error('Geocoding API error:', response.statusText);
      return geocodeLocationMock(locationQuery);
    }

    const data = await response.json();

    if (data.results && data.results.length > 0) {
      const result = data.results[0];
      return {
        coordinates: {
          lat: result.geometry.lat,
          lng: result.geometry.lng,
        },
        formattedAddress: result.formatted,
        city: result.components.city || result.components.town,
        state: result.components.state,
        country: result.components.country,
      };
    }

    return null;
  } catch (error) {
    console.error('Error geocoding location:', error);
    return geocodeLocationMock(locationQuery);
  }
};

// Mock geocoding for demo/fallback
const geocodeLocationMock = (locationQuery: string): LocationResult | null => {
  const query = locationQuery.toLowerCase().trim();
  
  // Try exact match first
  if (MOCK_LOCATIONS[query]) {
    return {
      coordinates: MOCK_LOCATIONS[query],
      formattedAddress: locationQuery,
    };
  }

  // Try partial match
  const matchedKey = Object.keys(MOCK_LOCATIONS).find(key => 
    query.includes(key) || key.includes(query)
  );

  if (matchedKey) {
    return {
      coordinates: MOCK_LOCATIONS[matchedKey],
      formattedAddress: locationQuery,
    };
  }

  // Try removing common suffixes and retry
  const cleanedQuery = query
    .replace(/, south africa$/i, '')
    .replace(/, usa$/i, '')
    .replace(/, united states$/i, '')
    .trim();
  
  if (cleanedQuery !== query) {
    if (MOCK_LOCATIONS[cleanedQuery]) {
      return {
        coordinates: MOCK_LOCATIONS[cleanedQuery],
        formattedAddress: locationQuery,
      };
    }
    
    const cleanedMatch = Object.keys(MOCK_LOCATIONS).find(key => 
      cleanedQuery.includes(key) || key.includes(cleanedQuery)
    );
    
    if (cleanedMatch) {
      return {
        coordinates: MOCK_LOCATIONS[cleanedMatch],
        formattedAddress: locationQuery,
      };
    }
  }

  return null;
};

// Calculate distance between two coordinates using Haversine formula
// Returns distance in kilometers
export const calculateDistance = (
  coord1: Coordinates,
  coord2: Coordinates
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = toRad(coord2.lat - coord1.lat);
  const dLng = toRad(coord2.lng - coord1.lng);

  const lat1 = toRad(coord1.lat);
  const lat2 = toRad(coord2.lat);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.sin(dLng / 2) * Math.sin(dLng / 2) * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return distance;
};

// Convert degrees to radians
const toRad = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};

// Find events within a radius of a location
export const findEventsNearLocation = async (
  locationQuery: string,
  events: any[],
  radiusKm: number = 100
): Promise<any[]> => {
  const searchLocation = await geocodeLocation(locationQuery);
  
  if (!searchLocation) {
    return [];
  }

  const eventsWithDistance = await Promise.all(
    events.map(async (event) => {
      const eventLocation = await geocodeLocation(event.location);
      
      if (!eventLocation) {
        return null;
      }

      const distance = calculateDistance(
        searchLocation.coordinates,
        eventLocation.coordinates
      );

      return {
        ...event,
        distance,
        distanceFormatted: distance < 1 
          ? `${Math.round(distance * 1000)}m` 
          : `${Math.round(distance)}km`,
      };
    })
  );

  // Filter out null results and events outside radius, then sort by distance
  return eventsWithDistance
    .filter((event): event is NonNullable<typeof event> => 
      event !== null && event.distance <= radiusKm
    )
    .sort((a, b) => a.distance - b.distance);
};

// Get user's current location using browser geolocation
export const getCurrentLocation = (): Promise<Coordinates | null> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => {
        // Silently handle geolocation errors
        // This is expected in environments where geolocation is disabled or unavailable
        resolve(null);
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 0
      }
    );
  });
};

// Reverse geocode coordinates to location name
export const reverseGeocode = async (coords: Coordinates): Promise<string | null> => {
  if (OPENCAGE_API_KEY === 'YOUR_API_KEY_HERE') {
    return 'Current Location';
  }

  try {
    const response = await fetch(
      `${OPENCAGE_API_URL}?q=${coords.lat}+${coords.lng}&key=${OPENCAGE_API_KEY}&limit=1`
    );

    if (!response.ok) {
      return 'Current Location';
    }

    const data = await response.json();

    if (data.results && data.results.length > 0) {
      return data.results[0].formatted;
    }

    return 'Current Location';
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    return 'Current Location';
  }
};
