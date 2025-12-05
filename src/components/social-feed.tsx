import { Card, CardContent, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, MessageCircle, Share2, MoreHorizontal, MapPin } from "lucide-react";

const posts = [
  {
    id: 1,
    user: {
      name: "Mike Rodriguez",
      username: "@mikerod",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike"
    },
    content: "Just finished installing the new exhaust system on my GT86! The sound is absolutely incredible. Can't wait for this weekend's meet to show it off! 🔥",
    image: "https://images.unsplash.com/photo-1721185774987-4f1283e0715e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjYXIlMjBtZWV0fGVufDF8fHx8MTc1ODY5OTU0Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 127,
    comments: 23,
    shares: 8,
    timestamp: "2 hours ago",
    location: "Los Angeles, CA"
  },
  {
    id: 2,
    user: {
      name: "Sarah Chen",
      username: "@sarahc",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah"
    },
    content: "Amazing turnout at today's Cars & Coffee! Met so many awesome people and saw some incredible builds. The car community never fails to inspire me ❤️",
    likes: 89,
    comments: 15,
    shares: 12,
    timestamp: "4 hours ago",
    location: "Seattle, WA"
  },
  {
    id: 3,
    user: {
      name: "David Kim",
      username: "@davekim",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david"
    },
    content: "Finally got my hands on this beauty! 1967 Camaro SS with original 396 big block. It's been my dream car since I was a kid. Time to start the restoration project! 🏁",
    image: "https://images.unsplash.com/photo-1720984414197-4d8e9ac365ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwY2FyJTIwc2hvd3xlbnwxfHx8fDE3NTg2OTk1NDN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    likes: 234,
    comments: 47,
    shares: 31,
    timestamp: "1 day ago",
    location: "Phoenix, AZ"
  }
];

export function SocialFeed() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Community Feed</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Stay connected with the latest updates, builds, and stories from car enthusiasts in your area and beyond.
        </p>
      </div>
      
      <div className="space-y-6 mb-8">
        {posts.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={post.user.avatar} />
                    <AvatarFallback>{post.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{post.user.name}</p>
                    <div className="flex items-center text-sm text-muted-foreground space-x-2">
                      <span>{post.user.username}</span>
                      <span>•</span>
                      <span>{post.timestamp}</span>
                      {post.location && (
                        <>
                          <span>•</span>
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            <span>{post.location}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              <p className="mb-4">{post.content}</p>
              
              {post.image && (
                <div className="mb-4 rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt="Post image"
                    className="w-full h-auto max-h-96 object-cover"
                  />
                </div>
              )}
              
              <div className="flex items-center justify-between pt-4 border-t">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-muted-foreground hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-muted-foreground hover:text-red-500 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-muted-foreground hover:text-red-600 transition-colors">
                    <Share2 className="w-5 h-5" />
                    <span>{post.shares}</span>
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center">
        <Button variant="outline" size="lg">
          Load More Posts
        </Button>
      </div>
    </section>
  );
}