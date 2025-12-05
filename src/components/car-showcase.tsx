import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, MessageCircle, Share2, Eye } from "lucide-react";

const cars = [
  {
    id: 1,
    make: "Porsche",
    model: "911 GT3",
    year: "2023",
    owner: "Alex Rodriguez",
    username: "@alexrods",
    location: "Miami, FL",
    image: "https://images.unsplash.com/photo-1614273506835-d09e0d4ba3d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBlcmNhciUyMGNvbGxlY3Rpb258ZW58MXx8fHwxNzU4Njk5NTQzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 342,
    comments: 28,
    views: 1240,
    tags: ["Supercar", "German", "Track"]
  },
  {
    id: 2,
    make: "Nissan",
    model: "Skyline GT-R",
    year: "1999",
    owner: "Jamie Chen",
    username: "@jdmlegend",
    location: "Los Angeles, CA",
    image: "https://images.unsplash.com/photo-1620882796805-089504e2a068?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZG0lMjBjYXJzJTIwcGFya2VkfGVufDF8fHx8MTc1ODY5OTU0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 567,
    comments: 45,
    views: 2180,
    tags: ["JDM", "Import", "Classic"]
  },
  {
    id: 3,
    make: "Ford",
    model: "Mustang GT",
    year: "1969",
    owner: "Mike Thompson",
    username: "@muscleking",
    location: "Detroit, MI",
    image: "https://images.unsplash.com/photo-1745942449598-2930ac54941b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNjbGUlMjBjYXIlMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzU4Njk5NTQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 423,
    comments: 52,
    views: 1890,
    tags: ["Muscle", "American", "Classic"]
  },
  {
    id: 4,
    make: "BMW",
    model: "M3 Competition",
    year: "2022",
    owner: "Sarah Johnson",
    username: "@bmwgirl",
    location: "Seattle, WA",
    image: "https://images.unsplash.com/photo-1758563920553-7c24c255a392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhjYXIlMjBlbnRodXNpYXN0JTIwY29tbXVuaXR5fGVufDF8fHx8MTc1ODY5OTU0M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 289,
    comments: 34,
    views: 956,
    tags: ["BMW", "Performance", "Modern"]
  }
];

export function CarShowcase() {
  return (
    <section className="bg-muted/30 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Community Garage</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Showcase your pride and joy with the community. Share your build story, connect with fellow enthusiasts, and get inspired by amazing rides.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {cars.map((car) => (
            <Card key={car.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <ImageWithFallback
                  src={car.image}
                  alt={`${car.year} ${car.make} ${car.model}`}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${car.username}`} />
                    <AvatarFallback>{car.owner.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{car.owner}</p>
                    <p className="text-sm text-muted-foreground">{car.username} • {car.location}</p>
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="text-xl font-semibold">{car.year} {car.make} {car.model}</h3>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {car.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <button className="flex items-center space-x-1 text-muted-foreground hover:text-red-500 transition-colors">
                      <Heart className="w-5 h-5" />
                      <span className="text-sm">{car.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 text-muted-foreground hover:text-red-500 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                      <span className="text-sm">{car.comments}</span>
                    </button>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Eye className="w-5 h-5" />
                      <span className="text-sm">{car.views}</span>
                    </div>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button variant="outline" size="lg">
            <Share2 className="w-5 h-5 mr-2" />
            Share Your Car
          </Button>
        </div>
      </div>
    </section>
  );
}