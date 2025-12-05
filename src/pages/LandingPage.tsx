import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Calendar, Users, MapPin, MessageSquare, Trophy, Zap, Shield } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Calendar,
      title: 'Find Events',
      description: 'Discover local car meetups happening near you',
    },
    {
      icon: MapPin,
      title: 'Post Meetups',
      description: 'Create and share your own car events',
    },
    {
      icon: Users,
      title: 'Car Community',
      description: 'Connect with fellow car enthusiasts',
    },
    {
      icon: MessageSquare,
      title: 'Social Feed',
      description: 'Share photos and stories from your meets',
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: 'Instant Connections',
      description: 'Meet fellow enthusiasts in real-time at organized events',
    },
    {
      icon: Trophy,
      title: 'Exclusive Events',
      description: 'Access to members-only car shows and meetups',
    },
    {
      icon: Shield,
      title: 'Safe Community',
      description: 'Verified members and moderated events for your safety',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-black text-white overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1687274390959-9206c6393174?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
            alt="Car Meetup"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-6xl mx-auto px-4 py-24 md:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-white mb-6">Rev Up Your Social Life</h1>
            <p className="text-gray-200 mb-8 max-w-2xl mx-auto">
              Join the ultimate platform connecting car enthusiasts worldwide. 
              Discover epic meetups, showcase your ride, and build lifelong friendships 
              with people who share your passion for automobiles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={() => navigate('/register')}
              >
                Join the Community
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-black"
                onClick={() => navigate('/login')}
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-gray-50 border-y border-gray-200">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h2 className="text-red-600 mb-1">10K+</h2>
              <p className="text-gray-600">Active Members</p>
            </div>
            <div>
              <h2 className="text-red-600 mb-1">500+</h2>
              <p className="text-gray-600">Monthly Events</p>
            </div>
            <div>
              <h2 className="text-red-600 mb-1">50+</h2>
              <p className="text-gray-600">Cities</p>
            </div>
            <div>
              <h2 className="text-red-600 mb-1">24/7</h2>
              <p className="text-gray-600">Community Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4">Everything You Need</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Powerful features designed specifically for car enthusiasts to connect, 
              share, and organize unforgettable meetups.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-xl transition-all hover:-translate-y-1">
                  <div className="bg-red-600 text-white w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Showcase Section with Image */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6">Join Epic Car Meetups</h2>
              <p className="text-gray-600 mb-6">
                From classic car shows to supercar rallies, find and join events 
                that match your automotive interests. Our platform makes it easy 
                to discover what's happening in your area and connect with organizers.
              </p>
              <div className="space-y-4">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex gap-4">
                      <div className="bg-red-600 text-white w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="mb-1">{benefit.title}</h4>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1614273506835-d09e0d4ba3d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
                alt="Supercar Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white mb-4">Ready to Start Your Journey?</h2>
          <p className="text-gray-300 mb-8">
            Join thousands of car enthusiasts and never miss another amazing meetup. 
            Your next automotive adventure is just one click away.
          </p>
          <Button
            size="lg"
            className="bg-red-600 text-white hover:bg-red-700"
            onClick={() => navigate('/register')}
          >
            Get Started for Free
          </Button>
        </div>
      </section>
    </div>
  );
}
