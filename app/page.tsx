import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Users, Calendar, Heart, BookOpen, ChevronRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white border-b border-border sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-lg">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-primary">Church Connect</h1>
            <div className="space-x-md">
              <Link href="/auth/login">
                <Button variant="outline">Log In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button>Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-bg-secondary via-background to-bg-secondary py-3xl md:py-4xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-text mb-lg animate-fade-in">
            Connect with Your Church Community
          </h1>
          <p className="text-xl text-text-secondary mb-2xl max-w-2xl mx-auto animate-slide-up">
            Discover events, join life groups, give to your church, and stay
            connected with your faith community all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-lg justify-center animate-slide-up">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-2xl w-full sm:w-auto">
                Get Started
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-2xl w-full sm:w-auto"
              >
                Log In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-3xl bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-3xl text-text">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-2xl">
            {/* Events */}
            <div className="p-2xl bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl hover:shadow-lg transition-all duration-300 group">
              <div className="p-lg bg-primary/10 rounded-lg w-fit mb-lg group-hover:bg-primary/20 transition-colors">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-text mb-md">Events</h3>
              <p className="text-text-secondary mb-lg">
                Discover and RSVP to church events. Stay updated with service
                times and special gatherings.
              </p>
            </div>

            {/* Life Groups */}
            <div className="p-2xl bg-gradient-to-br from-secondary/5 to-secondary/10 rounded-xl hover:shadow-lg transition-all duration-300 group">
              <div className="p-lg bg-secondary/10 rounded-lg w-fit mb-lg group-hover:bg-secondary/20 transition-colors">
                <Users className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-text mb-md">Life Groups</h3>
              <p className="text-text-secondary mb-lg">
                Join small groups for deeper fellowship. Connect with others on
                your spiritual journey.
              </p>
            </div>

            {/* Giving */}
            <div className="p-2xl bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl hover:shadow-lg transition-all duration-300 group">
              <div className="p-lg bg-accent/10 rounded-lg w-fit mb-lg group-hover:bg-accent/20 transition-colors">
                <Heart className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-text mb-md">Giving</h3>
              <p className="text-text-secondary mb-lg">
                Support your church with secure, easy giving. Make both
                one-time and recurring donations.
              </p>
            </div>

            {/* Resources */}
            <div className="p-2xl bg-gradient-to-br from-warning/5 to-warning/10 rounded-xl hover:shadow-lg transition-all duration-300 group">
              <div className="p-lg bg-warning/10 rounded-lg w-fit mb-lg group-hover:bg-warning/20 transition-colors">
                <BookOpen className="w-8 h-8 text-warning" />
              </div>
              <h3 className="text-xl font-bold text-text mb-md">Resources</h3>
              <p className="text-text-secondary mb-lg">
                Access sermons, teachings, and spiritual resources. Grow in
                your faith anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-3xl bg-gradient-to-br from-primary to-primary-dark">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-lg">
            Ready to Connect?
          </h2>
          <p className="text-xl text-white/80 mb-2xl max-w-2xl mx-auto">
            Join your church community today and start exploring everything
            Church Connect has to offer.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" variant="secondary" className="text-lg gap-md">
              Get Started Now
              <ChevronRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-text text-white py-3xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-3xl mb-3xl">
            <div>
              <h3 className="text-2xl font-bold mb-lg">Church Connect</h3>
              <p className="text-white/60">
                Connecting faith communities through technology and ministry.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-lg">Quick Links</h4>
              <ul className="space-y-md text-white/60">
                <li>
                  <Link href="/auth/login" className="hover:text-white transition-colors">
                    Log In
                  </Link>
                </li>
                <li>
                  <Link href="/auth/signup" className="hover:text-white transition-colors">
                    Sign Up
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-lg">Contact</h4>
              <p className="text-white/60">
                Questions? Reach out to our support team.
              </p>
            </div>
          </div>
          <div className="border-t border-white/10 pt-lg text-center text-white/60 text-sm">
            <p>&copy; 2025 Church Connect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
