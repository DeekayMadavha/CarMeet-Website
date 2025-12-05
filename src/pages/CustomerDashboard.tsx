import { useState, useEffect } from 'react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { getCurrentUser, getEvents, createEvent, getUserEvents, updateEvent, deleteEvent, MeetupEvent } from '../utils/auth';
import { Calendar, MapPin, Clock, Plus, Edit2, Trash2, User, Search, Car, TrendingUp, Award, Heart, Bell, Loader2, Navigation } from 'lucide-react';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Badge } from '../components/ui/badge';
import { getEventsNeedingReminders, markReminderShown } from '../utils/eventReminders';
import { findEventsNearLocation, getCurrentLocation, reverseGeocode } from '../utils/locationService';
import { LocationSearchHelp } from '../components/LocationSearchHelp';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';

export function CustomerDashboard() {
  const currentUser = getCurrentUser();
  const [allEvents, setAllEvents] = useState<MeetupEvent[]>([]);
  const [myEvents, setMyEvents] = useState<MeetupEvent[]>([]);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<MeetupEvent | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
  });
  const [successMessage, setSuccessMessage] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [savedEvents, setSavedEvents] = useState<string[]>([]);
  const [reminderDialogOpen, setReminderDialogOpen] = useState(false);
  const [upcomingReminders, setUpcomingReminders] = useState<MeetupEvent[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchRadius, setSearchRadius] = useState(100);

  useEffect(() => {
    loadEvents();
    // Load saved events from localStorage
    const saved = localStorage.getItem('savedEvents');
    if (saved) {
      setSavedEvents(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    // Check for event reminders when component mounts or saved events change
    if (savedEvents.length > 0 && allEvents.length > 0) {
      const reminders = getEventsNeedingReminders(savedEvents, allEvents);
      if (reminders.length > 0) {
        setUpcomingReminders(reminders);
        setReminderDialogOpen(true);
      }
    }
  }, [savedEvents, allEvents]);

  const loadEvents = () => {
    const events = getEvents();
    setAllEvents(events);
    if (currentUser) {
      const userEvents = getUserEvents(currentUser.id);
      setMyEvents(userEvents);
    }
  };

  const refreshSearch = async () => {
    // Re-run the search if user has already performed a search
    if (hasSearched && locationQuery) {
      try {
        const events = getEvents();
        const upcomingEvents = events.filter(event => new Date(event.date) >= new Date());
        const nearbyEvents = await findEventsNearLocation(locationQuery, upcomingEvents, searchRadius);
        setFilteredEvents(nearbyEvents);
      } catch (error) {
        console.error('Error refreshing search:', error);
      }
    }
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;

    createEvent({
      ...formData,
      createdBy: currentUser.id,
      createdByUsername: currentUser.username,
    });

    setFormData({ title: '', description: '', date: '', time: '', location: '' });
    setCreateDialogOpen(false);
    setSuccessMessage('Event created successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
    loadEvents();
    // Refresh search results if user has performed a search
    setTimeout(() => refreshSearch(), 100);
  };

  const handleEditEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent) return;

    updateEvent(editingEvent.id, formData);
    setEditDialogOpen(false);
    setEditingEvent(null);
    setFormData({ title: '', description: '', date: '', time: '', location: '' });
    setSuccessMessage('Event updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
    loadEvents();
    // Refresh search results if user has performed a search
    setTimeout(() => refreshSearch(), 100);
  };

  const handleDeleteEvent = (eventId: string) => {
    if (confirm('Are you sure you want to delete this event?')) {
      deleteEvent(eventId);
      setSuccessMessage('Event deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
      loadEvents();
      // Refresh search results if user has performed a search
      setTimeout(() => refreshSearch(), 100);
    }
  };

  const openEditDialog = (event: MeetupEvent) => {
    setEditingEvent(event);
    setFormData({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
    });
    setEditDialogOpen(true);
  };

  const handleCloseReminder = () => {
    // Mark all shown reminders as seen
    upcomingReminders.forEach(event => {
      markReminderShown(event.id);
    });
    setReminderDialogOpen(false);
    setUpcomingReminders([]);
  };

  const toggleSaveEvent = (eventId: string) => {
    const newSaved = savedEvents.includes(eventId)
      ? savedEvents.filter(id => id !== eventId)
      : [...savedEvents, eventId];
    setSavedEvents(newSaved);
    localStorage.setItem('savedEvents', JSON.stringify(newSaved));
    setSuccessMessage(savedEvents.includes(eventId) ? 'Event removed from saved!' : 'Event saved!');
    setTimeout(() => setSuccessMessage(''), 2000);
  };

  const handleLocationSearch = async () => {
    if (!locationQuery.trim()) {
      setSuccessMessage('Please enter a location to search');
      setTimeout(() => setSuccessMessage(''), 3000);
      return;
    }

    setIsSearching(true);
    setHasSearched(true);

    try {
      const upcomingEvents = allEvents.filter(event => new Date(event.date) >= new Date());
      const nearbyEvents = await findEventsNearLocation(locationQuery, upcomingEvents, searchRadius);
      
      setFilteredEvents(nearbyEvents);
      
      if (nearbyEvents.length === 0) {
        setSuccessMessage(`No events found within ${searchRadius}km of "${locationQuery}". Try expanding your search radius.`);
        setTimeout(() => setSuccessMessage(''), 5000);
      } else {
        setSuccessMessage(`Found ${nearbyEvents.length} event${nearbyEvents.length > 1 ? 's' : ''} near "${locationQuery}"`);
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      console.error('Error searching events:', error);
      setSuccessMessage('Error searching for events. Please try again.');
      setTimeout(() => setSuccessMessage(''), 3000);
    } finally {
      setIsSearching(false);
    }
  };

  const handleUseCurrentLocation = async () => {
    setIsSearching(true);
    try {
      const coords = await getCurrentLocation();
      if (coords) {
        const locationName = await reverseGeocode(coords);
        setLocationQuery(locationName || 'Current Location');
        
        const upcomingEvents = allEvents.filter(event => new Date(event.date) >= new Date());
        const nearbyEvents = await findEventsNearLocation(locationName || '', upcomingEvents, searchRadius);
        
        setFilteredEvents(nearbyEvents);
        setHasSearched(true);
        
        setSuccessMessage(`Found ${nearbyEvents.length} event${nearbyEvents.length > 1 ? 's' : ''} near your location`);
        setTimeout(() => setSuccessMessage(''), 3000);
      } else {
        setSuccessMessage('Unable to access your location. Please enter a location manually.');
        setTimeout(() => setSuccessMessage(''), 3000);
      }
    } catch (error) {
      // Silently handle geolocation errors (expected in some environments)
      setSuccessMessage('Unable to access location. Please enter a location manually.');
      setTimeout(() => setSuccessMessage(''), 3000);
    } finally {
      setIsSearching(false);
    }
  };

  const mySavedEvents = allEvents.filter(event => savedEvents.includes(event.id));
  const upcomingEvents = allEvents.filter(event => new Date(event.date) >= new Date());

  // Statistics
  const stats = {
    eventsCreated: myEvents.length,
    upcomingEvents: upcomingEvents.filter(e => e.createdBy === currentUser?.id).length,
    savedEvents: savedEvents.length,
    totalAttendees: myEvents.length * 12, // Mock data
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="mb-2">Customer Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {currentUser?.username}!
          </p>
        </div>

        {successMessage && (
          <Alert className="mb-6 border-green-500 text-green-700">
            <AlertDescription>{successMessage}</AlertDescription>
          </Alert>
        )}

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Events Created</p>
                <h2>{stats.eventsCreated}</h2>
              </div>
              <Calendar className="h-8 w-8 text-red-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Upcoming Events</p>
                <h2>{stats.upcomingEvents}</h2>
              </div>
              <TrendingUp className="h-8 w-8 text-red-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Saved Events</p>
                <h2>{stats.savedEvents}</h2>
              </div>
              <Heart className="h-8 w-8 text-red-600" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Reach</p>
                <h2>{stats.totalAttendees}</h2>
              </div>
              <Award className="h-8 w-8 text-red-600" />
            </div>
          </Card>
        </div>

        {/* Profile Section */}
        <Card className="p-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center">
              <User className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <h3>{currentUser?.username}</h3>
              <p className="text-gray-600">{currentUser?.email}</p>
              <p className="text-gray-600">{currentUser?.phoneNumber}</p>
            </div>
            <Badge className="bg-red-600 text-white">{currentUser?.role}</Badge>
          </div>
        </Card>

        {/* Tabs for different sections */}
        <Tabs defaultValue="discover" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="discover">Discover Events</TabsTrigger>
            <TabsTrigger value="myevents">My Events</TabsTrigger>
            <TabsTrigger value="saved">Saved Events</TabsTrigger>
          </TabsList>

          {/* Discover Events Tab */}
          <TabsContent value="discover" className="space-y-6">
            <Card className="p-6 bg-gradient-to-r from-red-50 to-white border-red-200">
              <div className="mb-4 flex items-start justify-between">
                <div>
                  <h3 className="mb-2">Search Events by Location</h3>
                  <p className="text-gray-600">Enter a city, state, or region to find car meetups near you</p>
                </div>
                <LocationSearchHelp />
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-red-600" />
                    <Input
                      placeholder="e.g., Los Angeles, Gauteng, Miami..."
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleLocationSearch()}
                      className="pl-10 h-12"
                      disabled={isSearching}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={handleLocationSearch}
                      disabled={isSearching}
                      className="bg-red-600 text-white hover:bg-red-700 h-12 px-6"
                    >
                      {isSearching ? (
                        <>
                          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          Searching...
                        </>
                      ) : (
                        <>
                          <Search className="h-4 w-4 mr-2" />
                          Search
                        </>
                      )}
                    </Button>
                    <Button 
                      onClick={handleUseCurrentLocation}
                      disabled={isSearching}
                      variant="outline"
                      className="h-12 px-6 border-red-600 text-red-600 hover:bg-red-50"
                    >
                      <Navigation className="h-4 w-4 mr-2" />
                      Use My Location
                    </Button>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Label className="whitespace-nowrap">Search Radius:</Label>
                  <div className="flex gap-2">
                    {[50, 100, 200, 500].map((radius) => (
                      <button
                        key={radius}
                        onClick={() => setSearchRadius(radius)}
                        className={`px-3 py-1 rounded-md transition-colors ${
                          searchRadius === radius
                            ? 'bg-red-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {radius}km
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            {!hasSearched ? (
              <Card className="p-12 text-center">
                <MapPin className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-700">Start Your Search</h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Enter a location above to discover exciting car meetups in your area. 
                  We'll show you all events within your selected radius.
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  <Badge variant="outline" className="text-gray-600">Los Angeles</Badge>
                  <Badge variant="outline" className="text-gray-600">Miami</Badge>
                  <Badge variant="outline" className="text-gray-600">New York</Badge>
                  <Badge variant="outline" className="text-gray-600">Gauteng</Badge>
                  <Badge variant="outline" className="text-gray-600">Chicago</Badge>
                </div>
              </Card>
            ) : filteredEvents.length === 0 ? (
              <Card className="p-12 text-center">
                <Car className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="mb-2 text-gray-700">No Events Found</h3>
                <p className="text-gray-600 mb-4">
                  No events found within {searchRadius}km of "{locationQuery}".
                </p>
                <Button 
                  onClick={() => setSearchRadius(searchRadius * 2)}
                  variant="outline"
                  className="border-red-600 text-red-600 hover:bg-red-50"
                >
                  Expand search to {searchRadius * 2}km
                </Button>
              </Card>
            ) : (
              <>
                <div className="flex justify-between items-center">
                  <p className="text-gray-600">
                    Showing {filteredEvents.length} event{filteredEvents.length > 1 ? 's' : ''} near <span className="font-medium text-gray-900">{locationQuery}</span>
                  </p>
                  <Button 
                    onClick={() => {
                      setHasSearched(false);
                      setFilteredEvents([]);
                      setLocationQuery('');
                    }}
                    variant="outline"
                    size="sm"
                  >
                    Clear Search
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredEvents.map((event) => (
                    <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow relative">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="mb-1">{event.title}</h3>
                          {event.distance !== undefined && (
                            <Badge variant="outline" className="text-red-600 border-red-600">
                              {event.distanceFormatted} away
                            </Badge>
                          )}
                        </div>
                        <button
                          onClick={() => toggleSaveEvent(event.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Heart
                            className={`h-5 w-5 ${savedEvents.includes(event.id) ? 'fill-red-600 text-red-600' : ''}`}
                          />
                        </button>
                      </div>
                      <p className="text-gray-600 mb-4">{event.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="h-4 w-4 text-red-600" />
                          <span>{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Clock className="h-4 w-4 text-red-600" />
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="h-4 w-4 text-red-600" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <User className="h-4 w-4 text-red-600" />
                          <span>By {event.createdByUsername}</span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </>
            )}
          </TabsContent>

          {/* My Events Tab */}
          <TabsContent value="myevents" className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-gray-600">Manage all the events you've created</p>
              <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-red-600 text-white hover:bg-red-700 gap-2">
                    <Plus className="h-4 w-4" />
                    Create Event
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create New Meetup Event</DialogTitle>
                    <DialogDescription>
                      Fill in the details below to create a new car meetup event.
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleCreateEvent} className="space-y-4">
                    <div>
                      <Label htmlFor="title">Event Title</Label>
                      <Input
                        id="title"
                        value={formData.title}
                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        placeholder="e.g., Sunday Cars & Coffee"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Describe your event..."
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="time">Time</Label>
                      <Input
                        id="time"
                        type="time"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        placeholder="e.g., Downtown Parking Lot"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-red-600 text-white hover:bg-red-700">
                      Create Event
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            {myEvents.length === 0 ? (
              <Card className="p-8 text-center">
                <Car className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't created any events yet.</p>
                <Button
                  onClick={() => setCreateDialogOpen(true)}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  Create Your First Event
                </Button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myEvents.map((event) => (
                  <Card key={event.id} className="p-6">
                    <h3 className="mb-3">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => openEditDialog(event)}
                        className="gap-2 flex-1"
                      >
                        <Edit2 className="h-4 w-4" />
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteEvent(event.id)}
                        className="gap-2 text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Saved Events Tab */}
          <TabsContent value="saved" className="space-y-4">
            <p className="text-gray-600">Events you've bookmarked for later</p>
            {mySavedEvents.length === 0 ? (
              <Card className="p-8 text-center">
                <Heart className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">You haven't saved any events yet.</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mySavedEvents.map((event) => (
                  <Card key={event.id} className="p-6 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start mb-3">
                      <h3>{event.title}</h3>
                      <button
                        onClick={() => toggleSaveEvent(event.id)}
                        className="text-red-600 hover:text-red-700 transition-colors"
                      >
                        <Heart className="h-5 w-5 fill-red-600" />
                      </button>
                    </div>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-4 w-4" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600">
                        <User className="h-4 w-4" />
                        <span>By {event.createdByUsername}</span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Edit Event Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Event</DialogTitle>
              <DialogDescription>
                Update the details of your car meetup event.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleEditEvent} className="space-y-4">
              <div>
                <Label htmlFor="edit-title">Event Title</Label>
                <Input
                  id="edit-title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit-date">Date</Label>
                <Input
                  id="edit-date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit-time">Time</Label>
                <Input
                  id="edit-time"
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="edit-location">Location</Label>
                <Input
                  id="edit-location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-red-600 text-white hover:bg-red-700">
                Update Event
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* Event Reminder Dialog */}
        <AlertDialog 
          open={reminderDialogOpen} 
          onOpenChange={(open) => {
            if (!open) {
              handleCloseReminder();
            }
            setReminderDialogOpen(open);
          }}
        >
          <AlertDialogContent className="max-w-2xl">
            <AlertDialogHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-red-600 p-3 rounded-full">
                  <Bell className="h-6 w-6 text-white" />
                </div>
                <AlertDialogTitle className="text-2xl">Upcoming Event Reminder!</AlertDialogTitle>
              </div>
              <AlertDialogDescription className="text-base">
                You have {upcomingReminders.length} saved event{upcomingReminders.length > 1 ? 's' : ''} coming up within the next 2 days:
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="space-y-4 max-h-96 overflow-y-auto py-4">
              {upcomingReminders.map(event => (
                <Card key={event.id} className="p-4 border-l-4 border-l-red-600">
                  <h3 className="mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-3">{event.description}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Calendar className="h-4 w-4 text-red-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Clock className="h-4 w-4 text-red-600" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 sm:col-span-2">
                      <MapPin className="h-4 w-4 text-red-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <AlertDialogFooter>
              <AlertDialogAction 
                onClick={handleCloseReminder}
                className="bg-red-600 text-white hover:bg-red-700 w-full sm:w-auto"
              >
                Got it, thanks!
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
