import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Users, Calendar, Heart, BookOpen, ChevronRight } from 'lucide-react'

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-[#a67c52]">Church Connect</h1>
            <div className="flex gap-3">
              <Link href="/auth/login">
                <Button variant="outline" className="border-[#a67c52] text-[#a67c52] hover:bg-[#a67c52]/10">Log In</Button>
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-[#a67c52] hover:bg-[#8b6941]">Sign Up</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#f0ebe5] via-[#fafbf8] to-[#f0ebe5] py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
            Connect with Your Church Community
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto animate-slide-up">
            Discover events, join life groups, give to your church, and stay
            connected with your faith community all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link href="/auth/signup">
              <Button size="lg" className="text-lg px-8 w-full sm:w-auto bg-[#a67c52] hover:bg-[#8b6941] shadow-md">
                Get Started
              </Button>
            </Link>
            <Link href="/auth/login">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 w-full sm:w-auto border-[#a67c52] text-[#a67c52] hover:bg-[#a67c52]/10"
              >
                Log In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Key Features
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Events */}
            <div className="p-8 bg-gradient-to-br from-[#a67c52]/5 to-[#a67c52]/10 rounded-xl hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
              <div className="p-4 bg-gradient-to-br from-[#a67c52] to-[#8b6941] rounded-lg w-fit mb-4 group-hover:shadow-md transition-all">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Events</h3>
              <p className="text-gray-600">
                Discover and RSVP to church events. Stay updated with service
                times and special gatherings.
              </p>
            </div>

            {/* Life Groups */}
            <div className="p-8 bg-gradient-to-br from-[#2d5a6a]/5 to-[#2d5a6a]/10 rounded-xl hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
              <div className="p-4 bg-gradient-to-br from-[#2d5a6a] to-[#4a7a8f] rounded-lg w-fit mb-4 group-hover:shadow-md transition-all">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Life Groups</h3>
              <p className="text-gray-600">
                Join small groups for deeper fellowship. Connect with others on
                your spiritual journey.
              </p>
            </div>

            {/* Giving */}
            <div className="p-8 bg-gradient-to-br from-[#d4a574]/5 to-[#d4a574]/10 rounded-xl hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
              <div className="p-4 bg-gradient-to-br from-[#d4a574] to-[#c9a876] rounded-lg w-fit mb-4 group-hover:shadow-md transition-all">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Giving</h3>
              <p className="text-gray-600">
                Support your church with secure, easy giving. Make both
                one-time and recurring donations.
              </p>
            </div>

            {/* Resources */}
            <div className="p-8 bg-gradient-to-br from-[#c9a876]/5 to-[#c9a876]/10 rounded-xl hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
              <div className="p-4 bg-gradient-to-br from-[#c9a876] to-[#a67c52] rounded-lg w-fit mb-4 group-hover:shadow-md transition-all">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Resources</h3>
              <p className="text-gray-600">
                Access sermons, teachings, and spiritual resources. Grow in
                your faith anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#a67c52] to-[#8b6941]">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Connect?
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Join your church community today and start exploring everything
            Church Connect has to offer.
          </p>
          <Link href="/auth/signup">
            <Button size="lg" className="text-lg gap-2 bg-white text-[#a67c52] hover:bg-gray-100 shadow-lg">
              Get Started Now
              <ChevronRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-[#c9a876]">Church Connect</h3>
              <p className="text-gray-400">
                Connecting faith communities through technology and ministry.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-gray-400">
                <li>
                  <Link href="/auth/login" className="hover:text-[#c9a876] transition-colors">
                    Log In
                  </Link>
                </li>
                <li>
                  <Link href="/auth/signup" className="hover:text-[#c9a876] transition-colors">
                    Sign Up
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">
                Questions? Reach out to our support team.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Church Connect. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
