import { Card, CardContent } from "../ui/card";
import { Badge } from "../ui/badge";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Users, Target, Heart, Trophy } from "lucide-react";

export function AboutPage() {
  const teamMembers = [
    {
      name: "Alex Rodriguez",
      role: "Founder & CEO",
      bio: "Car enthusiast with 15+ years in automotive events",
      expertise: "Event Management"
    },
    {
      name: "Sarah Chen",
      role: "CTO",
      bio: "Tech leader passionate about connecting communities",
      expertise: "Platform Development"
    },
    {
      name: "Mike Johnson",
      role: "Community Manager",
      bio: "Building relationships in the car community since 2010",
      expertise: "Community Building"
    },
    {
      name: "Emma Davis",
      role: "Head of Operations",
      bio: "Ensuring smooth operations for all CarMeet events",
      expertise: "Operations & Logistics"
    }
  ];

  const values = [
    {
      icon: Users,
      title: "Community First",
      description: "We believe in the power of bringing car enthusiasts together to share their passion."
    },
    {
      icon: Target,
      title: "Quality Events",
      description: "Every meetup is carefully curated to provide the best experience for our members."
    },
    {
      icon: Heart,
      title: "Passion Driven",
      description: "Our love for cars and community drives everything we do at CarMeet."
    },
    {
      icon: Trophy,
      title: "Excellence",
      description: "We strive for excellence in every aspect of our platform and services."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-red-900 to-black">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl mb-6">About CarMeet</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Connecting car enthusiasts worldwide through unforgettable meetups and experiences
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  CarMeet was born from a simple idea: car enthusiasts deserve a better way to connect, 
                  share their passion, and discover amazing automotive events in their area.
                </p>
                <p>
                  Founded in 2020 by a group of car lovers who were frustrated with the lack of 
                  centralized platforms for automotive meetups, CarMeet has grown into the premier 
                  destination for car enthusiasts worldwide.
                </p>
                <p>
                  Today, we're proud to serve over 50,000 members across hundreds of cities, 
                  facilitating thousands of meetups every month and helping build stronger 
                  automotive communities everywhere.
                </p>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1739288717700-c2673866705e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaXNzaW9uJTIwdmlzaW9uJTIwY29tcGFueXxlbnwxfHx8fDE3NTg3MDA0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Our Mission"
                className="w-full h-[400px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Mission & Vision</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Driving the future of automotive community building
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-8 border-red-100">
              <CardContent className="p-0">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Target className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-2xl mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To create the world's most comprehensive platform for car enthusiasts 
                    to discover, organize, and participate in automotive events while 
                    building lasting friendships through shared passion.
                  </p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="p-8 border-red-100">
              <CardContent className="p-0">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Heart className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="text-2xl mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    A world where every car enthusiast can easily find their community, 
                    share their passion, and experience the joy of automotive culture 
                    regardless of location or background.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card key={index} className="p-6 text-center border-red-100 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-xl mb-3">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground">
              The passionate people behind CarMeet
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden border-red-100 hover:shadow-lg transition-shadow">
                <div className="h-48 bg-gradient-to-br from-red-100 to-red-200 flex items-center justify-center">
                  <Users className="w-16 h-16 text-red-600" />
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl mb-2">{member.name}</h3>
                  <Badge variant="secondary" className="mb-3 bg-red-100 text-red-800">
                    {member.role}
                  </Badge>
                  <p className="text-muted-foreground text-sm mb-3">{member.bio}</p>
                  <p className="text-sm text-red-600 font-medium">{member.expertise}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl text-red-400 mb-2">50K+</div>
              <p className="text-gray-300">Active Members</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-red-400 mb-2">500+</div>
              <p className="text-gray-300">Cities Worldwide</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-red-400 mb-2">10K+</div>
              <p className="text-gray-300">Events Hosted</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-red-400 mb-2">98%</div>
              <p className="text-gray-300">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}