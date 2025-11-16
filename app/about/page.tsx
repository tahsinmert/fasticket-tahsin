import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { 
  RocketIcon,
  UsersIcon,
  TicketIcon,
  ShieldCheckIcon,
  HeartIcon,
  StarIcon,
  ArrowRightIcon
} from "lucide-react";

const features = [
  {
    image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?w=400&h=400&fit=crop',
    title: "Easy Ticket Booking",
    description: "Book tickets for your favorite events in just a few clicks"
  },
  {
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=400&fit=crop',
    title: "Trusted Organizers",
    description: "Connect with verified event organizers and creators"
  },
  {
    image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=400&fit=crop',
    title: "Secure & Safe",
    description: "Your data and payments are protected with industry-leading security"
  },
  {
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop',
    title: "Discover Events",
    description: "Find amazing events happening near you or online"
  }
];

const stats = [
  { label: "Events", value: "500+", color: "from-purple-500 to-pink-500" },
  { label: "Happy Guests", value: "10K+", color: "from-blue-500 to-cyan-500" },
  { label: "Organizers", value: "200+", color: "from-orange-500 to-red-500" },
  { label: "Cities", value: "50+", color: "from-green-500 to-emerald-500" }
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
              About Fasticket
            </Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Your Event Discovery Platform
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make it easy to discover, book, and enjoy amazing events happening around you
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Fasticket, we believe that events bring people together and create unforgettable memories. 
              Our mission is to make event discovery and ticket booking seamless, secure, and enjoyable for everyone. 
              Whether you're looking for concerts, workshops, parties, or sports events, we've got you covered.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {features.map((feature) => {
              return (
                <div key={feature.title} className="p-6 bg-card border rounded-xl hover:shadow-lg transition-shadow">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 overflow-hidden`}>
                    <Image 
                      src={feature.image}
                      alt={feature.title}
                      width={48}
                      height={48}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {stats.map((stat) => (
              <div key={stat.label} className="p-8 bg-card border rounded-xl text-center">
                <div className={`text-4xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Why Choose Us */}
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">Why Choose Fasticket?</h2>
            <div className="space-y-6">
              <div className="flex gap-4 p-6 bg-card border rounded-xl">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <Image 
                    src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=200&h=200&fit=crop"
                    alt="Wide Selection"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Wide Selection</h3>
                  <p className="text-muted-foreground">
                    Browse through hundreds of events across multiple categories including music, sports, education, and more.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-card border rounded-xl">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <Image 
                    src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=200&h=200&fit=crop"
                    alt="Secure Booking"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Secure Booking</h3>
                  <p className="text-muted-foreground">
                    Your transactions are secure and your personal information is protected with industry-standard encryption.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 p-6 bg-card border rounded-xl">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                  <Image 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop"
                    alt="User-Friendly"
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">User-Friendly</h3>
                  <p className="text-muted-foreground">
                    Our intuitive interface makes it easy to find and book events, whether you're on desktop or mobile.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
              <div className="p-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 rounded-2xl">
                <h2 className="text-3xl font-bold mb-4">Ready to Discover Events?</h2>
                <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                  Join thousands of event-goers and start exploring amazing experiences today
                </p>
                <div className="flex gap-4 justify-center">
                  <Link href="/events">
                    <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                      Browse Events
                      <ArrowRightIcon className="w-5 h-5 ml-2" />
                    </Button>
                  </Link>
                  <Link href="/organizations/create">
                    <Button size="lg" variant="outline">
                      Create Organization
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
        </div>
      </section>
    </div>
  );
}

