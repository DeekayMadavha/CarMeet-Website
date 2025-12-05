import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { 
  Calendar, 
  Users, 
  MapPin, 
  Camera, 
  MessageSquare, 
  Shield, 
  Smartphone, 
  BarChart3, 
  CheckCircle,
  Star
} from "lucide-react";

export function ServicesPage() {
  const services = [
    {
      title: "Event Management Platform",
      description: "Complete solution for creating, managing, and promoting car meetups and automotive events.",
      image: "https://images.unsplash.com/photo-1712903276040-c99b32a057eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMHBsYW5uaW5nJTIwc2VydmljZXxlbnwxfHx8fDE3NTg3MDA1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Easy event creation and management",
        "RSVP tracking and attendee management",
        "Automated reminders and notifications",
        "Event analytics and reporting",
        "Integration with Google Maps"
      ],
      pricing: "Free for basic events",
      badge: "Most Popular"
    },
    {
      title: "Community Building Tools",
      description: "Powerful features to help build and grow your local car enthusiast community.",
      image: "https://images.unsplash.com/photo-1696041757950-62e2c030283b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBwbGF0Zm9ybSUyMHNlcnZpY2V8ZW58MXx8fHwxNzU4NzAwNTM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Member profiles and car showcases",
        "Private messaging and group chats",
        "Photo sharing and social feeds",
        "Achievement system and badges",
        "Community moderation tools"
      ],
      pricing: "Included with membership",
      badge: "Community Favorite"
    },
    {
      title: "Mobile App Access",
      description: "Native mobile applications for iOS and Android with full platform functionality.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTg2NzU5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      features: [
        "Native iOS and Android apps",
        "Offline event information",
        "Push notifications for events",
        "GPS navigation to meetup locations",
        "Camera integration for sharing"
      ],
      pricing: "Free download",
      badge: "New"
    }
  ];

  const features = [
    {
      icon: Calendar,
      title: "Event Management",
      description: "Create and manage events with ease using our intuitive dashboard."
    },
    {
      icon: Users,
      title: "Community Building",
      description: "Connect with like-minded car enthusiasts in your area and beyond."
    },
    {
      icon: MapPin,
      title: "Location Discovery",
      description: "Find events near you with our advanced location-based search."
    },
    {
      icon: Camera,
      title: "Photo Sharing",
      description: "Share your car photos and memories with the community."
    },
    {
      icon: MessageSquare,
      title: "Social Features",
      description: "Chat, comment, and interact with other members seamlessly."
    },
    {
      icon: Shield,
      title: "Safe & Secure",
      description: "Your data and privacy are protected with enterprise-grade security."
    },
    {
      icon: Smartphone,
      title: "Mobile Ready",
      description: "Access CarMeet on any device with our responsive design and mobile apps."
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Track event performance and community engagement with detailed insights."
    }
  ];

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for casual car enthusiasts",
      features: [
        "Join unlimited events",
        "Basic profile creation",
        "Photo sharing",
        "Community access",
        "Mobile app access"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Event Organizer",
      price: "$19",
      period: "per month",
      description: "For those who want to host events",
      features: [
        "Everything in Free",
        "Create unlimited events",
        "Advanced event management",
        "Analytics and reporting",
        "Priority support",
        "Custom event branding"
      ],
      cta: "Start Organizing",
      popular: true
    },
    {
      name: "Community Leader",
      price: "$49",
      period: "per month",
      description: "For growing communities and clubs",
      features: [
        "Everything in Event Organizer",
        "Advanced moderation tools",
        "Custom community features",
        "API access",
        "White-label options",
        "Dedicated support"
      ],
      cta: "Lead Your Community",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-black via-red-900 to-black">
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative container mx-auto px-4">
          <div className="text-center text-white">
            <h1 className="text-4xl md:text-6xl mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to connect, organize, and grow your car community
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">What We Offer</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools and services designed specifically for car enthusiasts
            </p>
          </div>
          
          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 !== 0 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 !== 0 ? 'lg:col-start-2' : ''}>
                  <div className="relative">
                    {service.badge && (
                      <Badge className="absolute -top-4 left-0 bg-red-600 text-white z-10">
                        {service.badge}
                      </Badge>
                    )}
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[400px] object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </div>
                
                <div className={index % 2 !== 0 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <h3 className="text-3xl mb-4">{service.title}</h3>
                  <p className="text-lg text-muted-foreground mb-6">{service.description}</p>
                  
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex items-center gap-4">
                    <Button className="bg-red-600 hover:bg-red-700">
                      Learn More
                    </Button>
                    <span className="text-sm text-muted-foreground">{service.pricing}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Platform Features</h2>
            <p className="text-xl text-muted-foreground">
              Powerful tools to enhance your car community experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="p-6 text-center border-red-100 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-red-600" />
                    </div>
                    <h3 className="text-lg mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Choose Your Plan</h2>
            <p className="text-xl text-muted-foreground">
              Flexible pricing options for every type of car enthusiast
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <Card key={index} className={`relative p-8 border-2 ${plan.popular ? 'border-red-500 shadow-lg' : 'border-red-100'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-red-600 text-white px-4 py-1">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="p-0 pb-6">
                  <CardTitle className="text-2xl text-center">{plan.name}</CardTitle>
                  <div className="text-center">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  <p className="text-center text-muted-foreground">{plan.description}</p>
                </CardHeader>
                
                <CardContent className="p-0">
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className={`w-full ${plan.popular ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-900 hover:bg-black'}`}
                  >
                    {plan.cta}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-black text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join thousands of car enthusiasts who are already using CarMeet to connect and organize amazing events.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-red-600 hover:bg-red-700">
              Start Free Today
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-black">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}