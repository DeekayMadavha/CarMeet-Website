import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { MapPin, Calendar, Users, Clock } from "lucide-react";

const events = [
  {
    id: 1,
    title: "Sunday Cars & Coffee",
    location: "Downtown Plaza, Los Angeles",
    date: "March 3, 2024",
    time: "8:00 AM - 12:00 PM",
    attendees: 156,
    category: "Cars & Coffee",
    image: "https://images.unsplash.com/photo-1745942449598-2930ac54941b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNjbGUlMjBjYXIlMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzU4Njk5NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Join us for our weekly gathering of automotive enthusiasts. Bring your car, enjoy great coffee, and meet fellow car lovers."
  },
  {
    id: 2,
    title: "JDM Legends Meetup",
    location: "Sunset Point, San Diego",
    date: "March 5, 2024",
    time: "6:00 PM - 10:00 PM",
    attendees: 89,
    category: "JDM",
    image: "https://images.unsplash.com/photo-1620882796805-089504e2a068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZG0lMjBjYXJzJTIwcGFya2VkfGVufDF8fHx8MTc1ODY5OTU0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Celebrating Japanese automotive culture with a sunset meet featuring the best JDM builds in Southern California."
  },
  {
    id: 3,
    title: "Classic Car Show",
    location: "Heritage Park, Phoenix",
    date: "March 8, 2024",
    time: "10:00 AM - 4:00 PM",
    attendees: 234,
    category: "Classic",
    image: "https://images.unsplash.com/photo-1720984414197-4d8e9ac365ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwY2FyJTIwc2hvd3xlbnwxfHx8fDE3NTg2OTk1NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "A showcase of vintage automobiles from the 1950s-1980s. Judged competition with awards for various categories."
  }
];

export function FeaturedEvents() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Featured Events</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover the hottest car meetups happening near you. From casual coffee runs to organized shows, there's something for every enthusiast.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {events.map((event) => (
          <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-video relative">
              <ImageWithFallback
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
              <Badge className="absolute top-4 left-4 bg-red-600">
                {event.category}
              </Badge>
            </div>
            
            <CardHeader>
              <CardTitle className="line-clamp-2">{event.title}</CardTitle>
              <div className="flex items-center text-muted-foreground space-x-4">
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="text-sm">{event.location}</span>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="text-muted-foreground mb-4 line-clamp-2">{event.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{event.date}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-sm">
                  <Users className="w-4 h-4 mr-2" />
                  <span>{event.attendees} attending</span>
                </div>
              </div>
              
              <Button className="w-full">Join Event</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center">
        <Button variant="outline" size="lg">
          <MapPin className="w-5 h-5 mr-2" />
          View All Events
        </Button>
      </div>
    </section>
  );
}