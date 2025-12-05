# CarMeetUp - New Features

## Updated Features (Latest)

### 1. Custom Logo
- The application now uses a custom car logo provided by the user
- The logo appears in the navigation bar across all pages
- Located at: `/components/Logo.tsx`

### 2. Default Events
The application now includes **20 default events** across **6 major cities**:

#### Cities with Events:
- **Los Angeles, CA** (4 events)
  - Sunday Morning Cars & Coffee
  - Sunset Boulevard Cruise
  - Classic Car Show
  - Weekend Breakfast Meet (upcoming - tomorrow)

- **San Francisco, CA** (3 events)
  - Bay Area Supercar Meetup
  - Golden Gate Park Car Show
  - JDM Night Meet

- **Miami, FL** (4 events)
  - Beach Exotic Car Rally
  - Lowrider Showcase
  - Muscle Car Madness
  - Night Cruise (upcoming - 2 days from now)

- **New York, NY** (3 events)
  - Underground Parking Meetup
  - Brooklyn Cars & Coffee
  - Manhattan Electric Vehicle Expo

- **Chicago, IL** (3 events)
  - Winter Car Meet
  - Lake Shore Drive Cruise
  - Tuner Car Meetup

- **Austin, TX** (3 events)
  - German Car Gathering
  - Track Day Experience
  - South Congress Car Show

### 3. Event Search by Location
- Customers can search for events using the search bar in the "Discover Events" tab
- Search works by filtering events based on:
  - Event title
  - Location (city name)
  - Event description
- Real-time filtering as you type
- Example searches: "Los Angeles", "Miami", "San Francisco"

### 4. Event Reminder System
A sophisticated reminder system that alerts users about upcoming saved events:

#### How It Works:
1. **Save Events**: Users can save events by clicking the heart icon on any event card
2. **Automatic Reminders**: When a user visits their dashboard, the system checks all saved events
3. **2-Day Window**: If an event is happening within the next 2 days (0, 1, or 2 days away), a reminder popup appears
4. **Smart Notifications**: Each reminder is shown only once per day to avoid annoying users
5. **Beautiful UI**: The reminder dialog displays all upcoming events with complete details

#### Technical Details:
- Reminders are tracked in localStorage (`carmeetup_reminders`)
- The system checks the last time each reminder was shown
- Reminders reset after 24 hours
- Multiple upcoming events are shown in a single, scrollable dialog

#### Testing the Reminder System:
To test the reminder system:
1. Log in as a Customer
2. Go to the "Discover Events" tab
3. Find events titled "TOMORROW" or "COMING SOON"
4. Click the heart icon to save these events
5. Refresh the page or navigate away and back to the dashboard
6. You'll see a popup with your upcoming event reminders!

### 5. Persistent Data Storage
All data persists in localStorage:
- User accounts
- Created events
- Saved events (bookmarks)
- Reminder tracking
- Authentication state

## How to Use

### For Customers:
1. **Browse Events**: Go to "Discover Events" to see all available meetups
2. **Search**: Use the search bar to find events in your city
3. **Save Events**: Click the heart icon to bookmark events you're interested in
4. **Get Reminders**: Saved events will trigger reminders 2 days before the event
5. **Create Events**: Switch to "My Events" tab to create your own meetups
6. **Track Stats**: View your dashboard statistics (events created, saved events, etc.)

### For Admins:
1. **Manage Users**: View all registered users and their roles
2. **Manage Events**: See all events across the platform
3. **User Administration**: Change user roles or remove users if needed

## File Structure

### New Files:
- `/utils/eventReminders.ts` - Reminder system logic
- `/utils/testHelpers.ts` - Test utilities for creating upcoming events
- `/FEATURES.md` - This documentation file

### Modified Files:
- `/components/Logo.tsx` - Updated to use custom logo image
- `/utils/auth.ts` - Added default events initialization
- `/pages/CustomerDashboard.tsx` - Added reminder system integration

## Color Scheme
- Primary: Red (#DC2626 - red-600)
- Secondary: Black (#000000)
- Background: White (#FFFFFF)
- Accent: Gray tones for text and borders
