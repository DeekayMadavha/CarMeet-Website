import { Card } from '../components/ui/card';
import { Users, Target, Heart } from 'lucide-react';

export function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="mb-6">About CarMeetUp</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We're passionate about bringing car enthusiasts together through
            memorable meetups and community experiences.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="mb-6">Our Story</h2>
          <p className="text-gray-600 mb-4">
            CarMeetUp was founded by a group of car enthusiasts who saw the need
            for a dedicated platform to connect the automotive community. What
            started as informal weekend gatherings has evolved into a
            comprehensive platform serving thousands of members worldwide.
          </p>
          <p className="text-gray-600 mb-4">
            Our platform makes it easy for car lovers to discover local events,
            organize meetups, and build lasting connections with people who share
            their passion. Whether you're into classic cars, modern supercars,
            imports, or custom builds, CarMeetUp is your home.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="mb-3">Community First</h3>
              <p className="text-gray-600">
                We believe in fostering genuine connections and building a
                supportive community where everyone feels welcome.
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="mb-3">Passion Driven</h3>
              <p className="text-gray-600">
                Our love for automobiles drives everything we do, from feature
                development to community engagement.
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="bg-red-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="mb-3">Respect & Safety</h3>
              <p className="text-gray-600">
                We promote safe, respectful meetups and maintain a platform where
                everyone can enjoy their passion responsibly.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="mb-6">Our Mission</h2>
          <p className="text-gray-600">
            To create the world's most vibrant and connected automotive
            community, where enthusiasts can easily discover events, share their
            passion, and build meaningful relationships around their love for
            cars.
          </p>
        </div>
      </section>
    </div>
  );
}
