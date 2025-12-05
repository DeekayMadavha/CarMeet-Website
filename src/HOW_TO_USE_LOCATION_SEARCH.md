# How to Use Location-Based Event Search

## Quick Start Guide

### 1. Navigate to Customer Dashboard
- Log in with a Customer account
- Go to the "Discover Events" tab

### 2. Search for Events by Location

#### Method A: Manual Search
1. Enter a location in the search box:
   - City names: "Los Angeles", "Miami", "Johannesburg"
   - Regions: "Gauteng", "California", "Florida"
   - Partial matches work too: "gauteng" = "Gauteng"
2. Select your search radius (50km, 100km, 200km, or 500km)
3. Click "Search" button
4. Events within your radius will appear, sorted by distance

#### Method B: Use Current Location
1. Click "Use My Location" button
2. Allow browser location permission when prompted
3. Events near you will automatically appear

### 3. View Results
- Each event shows its distance from your search location
- Events are sorted by proximity (closest first)
- See event details: date, time, location, organizer

### 4. Save Events
- Click the heart icon on any event to save it
- Saved events appear in the "Saved Events" tab
- You'll receive reminders 2 days before saved events

## Available Locations (Mock Mode)

### United States
- **Los Angeles, CA** - 3 events
- **San Francisco, CA** - 3 events  
- **Miami, FL** - 3 events
- **New York, NY** - 3 events
- **Chicago, IL** - 3 events
- **Austin, TX** - 3 events

### South Africa
- **Johannesburg** (Gauteng) - 2 events
- **Pretoria** (Gauteng) - 1 event
- **Gauteng Region** - 3 events total

### Search Examples

✅ **"gauteng"** → Shows all events in Johannesburg and Pretoria area
✅ **"los angeles"** → Shows LA events
✅ **"california"** → Shows events across CA (LA, SF)
✅ **"miami"** → Shows Miami events
✅ **"CA"** → Shorthand for California works too

## Understanding Search Radius

### 50km Radius
- Best for: City-specific searches
- Shows: Events in the immediate metro area

### 100km Radius (Default)
- Best for: Regional searches
- Shows: Events in city + nearby suburbs

### 200km Radius
- Best for: Multi-city searches
- Shows: Events across wider region

### 500km Radius
- Best for: State/province-wide searches
- Shows: Events across large geographic area

## Tips & Tricks

### 🎯 Getting Better Results
1. Start with a specific city name
2. If no results, try the region/state name
3. Expand radius if needed
4. Check spelling matches available locations

### 🔍 Search Strategies
- **Looking for nearby events?** Use "My Location" + 50km radius
- **Weekend road trip?** Search destination city + 200km radius
- **Regional overview?** Search state/province + 500km radius

### 💡 Common Issues

**"No events found"**
- Try expanding search radius
- Check if location spelling matches available cities
- Some areas may not have events yet

**Distance showing as "Xkm away"**
- This is calculated from your search location
- Lower numbers = closer events
- Results sorted automatically by distance

## Event Privacy & Visibility

### Default Behavior
- ✅ Events are HIDDEN by default
- ✅ Must search by location to see events
- ✅ No events shown without location input
- ✅ Protects event privacy and reduces noise

### After Searching
- ✅ Only events within your radius appear
- ✅ Events sorted by distance (closest first)
- ✅ Clear search to hide events again

## Next Steps

### Want More Locations?
See `LOCATION_API_SETUP.md` for:
- Setting up real geocoding API
- Supporting worldwide locations
- Adding custom mock locations

### Creating Your Own Events?
- Go to "My Events" tab
- Click "Create Event"
- Include specific location (city, state/country)
- Your events will appear in location searches

### Saving Events?
- Click heart icon on events you're interested in
- View saved events in "Saved Events" tab
- Automatic reminders 2 days before event
- Track all your upcoming meets in one place

## Technical Details

### How Distance is Calculated
- Uses Haversine formula for accuracy
- Accounts for Earth's curvature
- Returns straight-line distance ("as the crow flies")
- Distances in kilometers

### Location Matching
- Case-insensitive searching
- Supports partial matches
- Fuzzy matching for common variations
- Falls back to mock data if API unavailable

### Performance
- Location search happens client-side
- Results appear instantly
- No server requests required (mock mode)
- Can search unlimited times

---

**Need Help?**
- Check browser console for errors
- Verify location spelling
- Try different search radius
- See LOCATION_API_SETUP.md for API configuration
