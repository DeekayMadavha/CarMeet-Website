export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: 'Admin' | 'Customer';
  createdAt: string;
}

export interface MeetupEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  createdBy: string;
  createdByUsername: string;
  createdAt: string;
}

// LocalStorage keys
const USERS_KEY = 'carmeetup_users';
const CURRENT_USER_KEY = 'carmeetup_current_user';
const EVENTS_KEY = 'carmeetup_events';

// User management
export const getUsers = (): User[] => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const saveUsers = (users: User[]): void => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

export const registerUser = (userData: Omit<User, 'id' | 'createdAt'>): { success: boolean; message: string } => {
  const users = getUsers();
  
  // Check if email already exists
  if (users.some(u => u.email === userData.email)) {
    return { success: false, message: 'Email already registered' };
  }
  
  const newUser: User = {
    ...userData,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  users.push(newUser);
  saveUsers(users);
  
  return { success: true, message: 'Registration successful' };
};

export const loginUser = (email: string, password: string): { success: boolean; user?: User; message: string } => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    return { success: false, message: 'Invalid email or password' };
  }
  
  // Save current user to localStorage
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  
  return { success: true, user, message: 'Login successful' };
};

export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

export const logoutUser = (): void => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const deleteUser = (userId: string): void => {
  const users = getUsers();
  const filteredUsers = users.filter(u => u.id !== userId);
  saveUsers(filteredUsers);
};

export const updateUserRole = (userId: string, newRole: 'Admin' | 'Customer'): void => {
  const users = getUsers();
  const userIndex = users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    users[userIndex].role = newRole;
    saveUsers(users);
  }
};

// Initialize default events
export const initializeDefaultEvents = (): void => {
  const existingEvents = localStorage.getItem(EVENTS_KEY);
  if (!existingEvents || JSON.parse(existingEvents).length === 0) {
    const defaultEvents: MeetupEvent[] = [
      // Los Angeles Events
      {
        id: 'default-1',
        title: 'LA Sunday Morning Cars & Coffee',
        description: 'Join us for the biggest weekly car meetup in Los Angeles! All makes and models welcome. Enjoy great coffee, amazing cars, and awesome people.',
        date: '2025-12-07',
        time: '08:00',
        location: 'Los Angeles, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-2',
        title: 'LA Sunset Boulevard Cruise',
        description: 'Cruise down the iconic Sunset Boulevard with fellow car enthusiasts. Meet at the starting point and enjoy a scenic drive through LA.',
        date: '2025-12-14',
        time: '18:00',
        location: 'Los Angeles, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-3',
        title: 'LA Classic Car Show',
        description: 'Showcase your classic cars or come admire vintage beauties from the 50s, 60s, and 70s. Trophies for best in show!',
        date: '2025-12-21',
        time: '10:00',
        location: 'Los Angeles, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // San Francisco Events
      {
        id: 'default-4',
        title: 'SF Bay Area Supercar Meetup',
        description: 'Exclusive meetup for supercar owners and enthusiasts. Network with other owners and enjoy the scenic Bay Area views.',
        date: '2025-12-06',
        time: '09:00',
        location: 'San Francisco, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-5',
        title: 'Golden Gate Park Car Show',
        description: 'Annual car show in the beautiful Golden Gate Park. All car types welcome, food trucks, and live music!',
        date: '2025-12-13',
        time: '11:00',
        location: 'San Francisco, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-6',
        title: 'SF JDM Night Meet',
        description: 'Japanese Domestic Market cars only! Show off your JDM build, meet fellow enthusiasts, and enjoy the SF night scene.',
        date: '2025-12-20',
        time: '20:00',
        location: 'San Francisco, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // Miami Events
      {
        id: 'default-7',
        title: 'Miami Beach Exotic Car Rally',
        description: 'Experience the ultimate exotic car rally through Miami Beach. Lamborghinis, Ferraris, McLarens and more!',
        date: '2025-12-08',
        time: '14:00',
        location: 'Miami, FL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-8',
        title: 'Miami Lowrider Showcase',
        description: 'Celebrate lowrider culture with hydraulics competitions, custom paint shows, and community vibes.',
        date: '2025-12-15',
        time: '15:00',
        location: 'Miami, FL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-9',
        title: 'Miami Muscle Car Madness',
        description: 'American muscle cars unite! Bring your Mustangs, Camaros, Challengers, and Corvettes for a thunderous gathering.',
        date: '2025-12-22',
        time: '12:00',
        location: 'Miami, FL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // New York Events
      {
        id: 'default-10',
        title: 'NYC Underground Parking Meetup',
        description: 'Secret location underground parking meetup. Limited spots, exotic and modified cars only.',
        date: '2025-12-05',
        time: '21:00',
        location: 'New York, NY',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-11',
        title: 'Brooklyn Cars & Coffee',
        description: 'Casual morning meetup in Brooklyn. Grab coffee, meet local car enthusiasts, and check out some amazing builds.',
        date: '2025-12-12',
        time: '08:30',
        location: 'New York, NY',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-12',
        title: 'Manhattan Electric Vehicle Expo',
        description: 'Showcase of the latest electric vehicles. Test drives, tech talks, and networking with EV enthusiasts.',
        date: '2025-12-19',
        time: '10:00',
        location: 'New York, NY',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // Chicago Events
      {
        id: 'default-13',
        title: 'Chicago Winter Car Meet',
        description: 'Brave the cold with fellow car enthusiasts! Indoor heated venue with space for 200+ cars.',
        date: '2025-12-07',
        time: '13:00',
        location: 'Chicago, IL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-14',
        title: 'Lake Shore Drive Cruise',
        description: 'Cruise along beautiful Lake Shore Drive. Meet at Navy Pier and enjoy the Chicago skyline views.',
        date: '2025-12-14',
        time: '16:00',
        location: 'Chicago, IL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-15',
        title: 'Chicago Tuner Car Meetup',
        description: 'Modified tuner cars showcase. Dyno competitions, best build awards, and aftermarket vendor booths.',
        date: '2025-12-21',
        time: '11:00',
        location: 'Chicago, IL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // Austin Events
      {
        id: 'default-16',
        title: 'Austin German Car Gathering',
        description: 'BMW, Mercedes, Porsche, Audi, and VW owners unite! Celebrate German engineering excellence.',
        date: '2025-12-08',
        time: '09:00',
        location: 'Austin, TX',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-17',
        title: 'Austin Track Day Experience',
        description: 'Take your car to the track! Professional instructors, timed laps, and adrenaline-pumping action.',
        date: '2025-12-15',
        time: '07:00',
        location: 'Austin, TX',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-18',
        title: 'South Congress Car Show',
        description: 'Keep Austin weird with unique custom builds and one-of-a-kind vehicles on South Congress Avenue.',
        date: '2025-12-22',
        time: '14:00',
        location: 'Austin, TX',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // South Africa Events (Gauteng Region)
      {
        id: 'default-19',
        title: 'Johannesburg Cars & Coffee',
        description: 'Monthly gathering of car enthusiasts in Joburg. All car types welcome - from classics to supercars!',
        date: '2025-12-07',
        time: '08:00',
        location: 'Johannesburg, South Africa',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-20',
        title: 'Pretoria Modified Car Show',
        description: 'Showcase your modified build! Stance, performance, and custom culture. Cash prizes for best builds.',
        date: '2025-12-14',
        time: '10:00',
        location: 'Pretoria, South Africa',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-21',
        title: 'Gauteng Supercar Sunday',
        description: 'Exclusive supercar and exotic car meetup. Ferraris, Lamborghinis, McLarens, and more in the heart of Gauteng.',
        date: '2025-12-21',
        time: '09:00',
        location: 'Johannesburg, South Africa',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      // Upcoming events (for testing reminder system)
      {
        id: 'default-22',
        title: 'Weekend Breakfast Meet - TOMORROW',
        description: 'Early morning meetup for breakfast and coffee. Bring your pride and joy and meet fellow car lovers!',
        date: getTomorrowDate(),
        time: '08:00',
        location: 'Los Angeles, CA',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      },
      {
        id: 'default-23',
        title: 'Night Cruise - COMING SOON',
        description: 'Late evening cruise through the city lights. Modified cars and sports cars welcome!',
        date: getTwoDaysFromNowDate(),
        time: '20:00',
        location: 'Miami, FL',
        createdBy: 'system',
        createdByUsername: 'CarMeetUp Team',
        createdAt: '2025-11-01T00:00:00.000Z'
      }
    ];
    
    saveEvents(defaultEvents);
  }
};

// Helper functions for creating upcoming event dates
function getTomorrowDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function getTwoDaysFromNowDate(): string {
  const twoDays = new Date();
  twoDays.setDate(twoDays.getDate() + 2);
  return twoDays.toISOString().split('T')[0];
}

// Event management
export const getEvents = (): MeetupEvent[] => {
  // Initialize default events on first load
  initializeDefaultEvents();
  const events = localStorage.getItem(EVENTS_KEY);
  return events ? JSON.parse(events) : [];
};

export const saveEvents = (events: MeetupEvent[]): void => {
  localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
};

export const createEvent = (eventData: Omit<MeetupEvent, 'id' | 'createdAt'>): MeetupEvent => {
  const events = getEvents();
  
  const newEvent: MeetupEvent = {
    ...eventData,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  
  events.push(newEvent);
  saveEvents(events);
  
  return newEvent;
};

export const updateEvent = (eventId: string, updates: Partial<MeetupEvent>): void => {
  const events = getEvents();
  const eventIndex = events.findIndex(e => e.id === eventId);
  if (eventIndex !== -1) {
    events[eventIndex] = { ...events[eventIndex], ...updates };
    saveEvents(events);
  }
};

export const deleteEvent = (eventId: string): void => {
  const events = getEvents();
  const filteredEvents = events.filter(e => e.id !== eventId);
  saveEvents(filteredEvents);
};

export const getUserEvents = (userId: string): MeetupEvent[] => {
  const events = getEvents();
  return events.filter(e => e.createdBy === userId);
};
