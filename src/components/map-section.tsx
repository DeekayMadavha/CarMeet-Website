import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MapPin, Navigation, Filter, Search } from "lucide-react";
import { Input } from "./ui/input";

const nearbyEvents = [
  {
    id: 1,
    title: "Weekend Cars & Coffee",
    location: "Downtown Plaza",
    distance: "0.8 miles",
    category: "Cars & Coffee",
    attendees: 67,
    date: "Tomorrow"
  },
  {
    id: 2,
    title: "JDM Night Meet",
    location: "Industrial District",
    distance: "2.1 miles",
    category: "JDM",
    attendees: 43,
    date: "Friday"
  },
  {
    id: 3,
    title: "Classic Car Cruise",
    location: "Seaside Boulevard",
    distance: "3.7 miles",
    category: "Classic",
    attendees: 89,
    date: "Sunday"
  }
];

export function MapSection() {
  return (
    <section className="bg-muted/30 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Discover Events Near You</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Use our interactive map to find car meetups in your area. Filter by event type, distance, and date to find the perfect gathering.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Placeholder */}
          <div className="lg:col-span-2">
            <Card className="h-[500px]">
              <CardContent className="p-0 h-full">
                <div className="relative h-full bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg overflow-hidden">
                  {/* Map Controls */}
                  <div className="absolute top-4 left-4 right-4 z-10">
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <Input 
                          placeholder="Search location..." 
                          className="bg-white shadow-sm"
                        />
                      </div>
                      <Button size="icon" className="shadow-sm">
                        <Search className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="outline" className="shadow-sm">
                        <Filter className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="outline" className="shadow-sm">
                        <Navigation className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Mock Map Content */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-red-500 mx-auto mb-4" />
                      <h3 className="text-xl font-semibold mb-2">Interactive Map</h3>
                      <p className="text-muted-foreground mb-4">
                        Google Maps integration will show<br />
                        real-time event locations and details
                      </p>
                      <Badge variant="secondary" className="bg-red-100 text-red-800">
                        Google Maps API Integration
                      </Badge>
                    </div>
                  </div>
                  
                  {/* Mock Map Pins */}
                  <div className="absolute top-1/4 left-1/3">
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-lg">
                      3
                    </div>
                  </div>
                  <div className="absolute top-1/2 right-1/4">
                    <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-lg">
                      7
                    </div>
                  </div>
                  <div className="absolute bottom-1/3 left-1/2">
                    <div className="w-6 h-6 bg-black rounded-full flex items-center justify-center text-white text-xs font-semibold shadow-lg">
                      12
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          {/* Events List */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  Nearby Events
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {nearbyEvents.map((event) => (
                  <div key={event.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium">{event.title}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {event.category}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {event.location} • {event.distance}
                      </p>
                      <p>{event.attendees} attending • {event.date}</p>
                    </div>
                    <Button size="sm" className="w-full mt-3">
                      View Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
            
            <Button className="w-full" variant="outline">
              <MapPin className="w-4 h-4 mr-2" />
              Find More Events
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}