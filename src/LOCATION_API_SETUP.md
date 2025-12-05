# Location API Setup Guide

## Overview
The CarMeetUp application uses location-based search to help users find events near them. By default, the app uses mock location data, but you can enable precise geocoding by setting up a free API key.

## Current Status
✅ **Mock Mode Active** - The app currently works with predefined location coordinates for common cities.

## Upgrade to Real Geocoding API

### Option 1: OpenCage Geocoding API (Recommended)

1. **Sign up for free** at [https://opencagedata.com/api](https://opencagedata.com/api)
   - Free tier: 2,500 requests/day
   - No credit card required

2. **Get your API key** from the dashboard

3. **Update the code**
   - Open `/utils/locationService.ts`
   - Find line 5: `const OPENCAGE_API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `'YOUR_API_KEY_HERE'` with your actual API key
   - Example: `const OPENCAGE_API_KEY = 'abc123def456ghi789';`

4. **That's it!** The app will now:
   - Support any location worldwide
   - Provide precise geocoding
   - Calculate accurate distances
   - Support addresses, cities, regions, postal codes

### Option 2: Other Geocoding Services

You can also use other services like:
- **Google Geocoding API** - Requires billing setup
- **Mapbox Geocoding API** - 100,000 free requests/month
- **LocationIQ** - 5,000 free requests/day

To use a different service, modify the `geocodeLocation` function in `/utils/locationService.ts` to match their API format.

## Features Available

### With Mock Data (Current)
✅ Search by major cities (Los Angeles, Miami, New York, Chicago, Austin, San Francisco)
✅ Search by US states (California, Florida, Texas, Illinois, New York)
✅ Search by South African locations (Gauteng, Johannesburg, Pretoria, Cape Town, Durban)
✅ Distance calculations
✅ Radius filtering (50km, 100km, 200km, 500km)

### With Real API
✅ All mock features PLUS:
✅ Any location worldwide
✅ Street addresses
✅ Postal codes
✅ Landmarks
✅ Neighborhoods
✅ More precise distance calculations

## How Location Search Works

1. **User enters a location** (e.g., "Gauteng", "Los Angeles", "Miami Beach")
2. **Geocoding converts it to coordinates** (latitude, longitude)
3. **System calculates distance** from search location to all event locations
4. **Events within radius are displayed** sorted by distance

## Current Location Feature

The "Use My Location" button uses your browser's built-in geolocation API:
- Works in both mock and API mode
- Requires user permission
- No API key needed
- Uses device GPS/WiFi positioning

## Privacy & Data

- Location searches are NOT stored on any server
- Geocoding requests go directly to the API provider
- No personal data is collected
- All searches happen in your browser

## Troubleshooting

**Events not showing?**
- Check that your search location matches available event locations
- Try expanding the search radius
- Verify the location spelling

**"Use My Location" not working?**
- Grant location permission in your browser
- Check if your browser supports geolocation
- Try HTTPS (required for geolocation)

**Want to add more mock locations?**
- Edit `/utils/locationService.ts`
- Add entries to `MOCK_LOCATIONS` object
- Format: `'location name': { lat: XX.XXXX, lng: XX.XXXX }`

## Support

For issues or questions about the location service:
1. Check the browser console for error messages
2. Verify your API key is correct (if using real API)
3. Ensure event locations match your search area
