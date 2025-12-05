import { Card } from '../components/ui/card';
import { Calendar, MapPin, Users, MessageSquare, Bell, Shield } from 'lucide-react';

export function ServicesPage() {
  const services = [
    {
      icon: Calendar,
      title: 'Find Events',
      description: 'Browse and discover car meetups happening in your area. Filter by date, location, and type of event.',
      features: [
        'Advanced search and filtering',
        'Calendar integration',
        'Event notifications',
        'RSVP functionality',
      ],
    },
    {
      icon: MapPin,
      title: 'Post Meetups',
      description: 'Create and manage your own car events. Share details, location, and attract fellow enthusiasts.',
      features: [
        'Easy event creation',
        'Location mapping',
        'Attendee management',
        'Event updates',
      ],
    },
    {
      icon: Users,
      title: 'Car Community',
      description: 'Connect with thousands of car enthusiasts who share your passion for automobiles.',
      features: [
        'Member profiles',
        'Follow other enthusiasts',
        'Join car clubs',
        'Private messaging',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Social Feed',
      description: 'Share photos, stories, and updates from your car meets and builds with the community.',
      features: [
        'Photo sharing',
        'Comments and likes',
        'Build progress updates',
        'Event recaps',
      ],
    },
    {
      icon: Bell,
      title: 'Notifications',
      description: 'Stay updated with real-time notifications about events, comments, and community activity.',
      features: [
        'Event reminders',
        'New event alerts',
        'Community updates',
        'Customizable preferences',
      ],
    },
    {
      icon: Shield,
      title: 'Safe & Moderated',
      description: 'Our platform is carefully moderated to ensure a safe and respectful environment for all members.',
      features: [
        'Community guidelines',
        'Report system',
        'Admin moderation',
        'Privacy controls',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-6">Our Services & Features</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Everything you need to discover, create, and participate in amazing
            car meetups and connect with your community.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card key={index} className="p-8">
                  <div className="bg-red-600 text-white w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-gray-600">
                        <div className="w-1.5 h-1.5 bg-black rounded-full" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-4">Ready to Join?</h2>
          <p className="text-gray-600 mb-8">
            Start discovering amazing car meetups and connect with enthusiasts in
            your area today.
          </p>
        </div>
      </section>
    </div>
  );
}
