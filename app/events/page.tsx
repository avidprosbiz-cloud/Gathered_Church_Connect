'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, MapPin, Users, ChevronRight, Plus, Filter } from 'lucide-react'
import { Event } from '@/lib/types'

export default function EventsPage() {
  const router = useRouter()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('upcoming')
  const [userRSVPs, setUserRSVPs] = useState<Set<string>>(new Set())

  useEffect(() => {
    loadEvents()
  }, [filter])

  const loadEvents = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      let query = supabase.from('events').select('*')

      const now = new Date().toISOString()
      if (filter === 'upcoming') {
        query = query.gte('start_date', now)
      } else if (filter === 'past') {
        query = query.lt('start_date', now)
      }

      const { data: eventsData, error } = await query.order('start_date', { ascending: filter !== 'past' })

      if (error) throw error

      setEvents(eventsData || [])

      // Load user's RSVPs
      const { data: rsvpData } = await supabase
        .from('event_rsvps')
        .select('event_id')
        .eq('user_id', user.id)

      if (rsvpData) {
        setUserRSVPs(new Set(rsvpData.map(r => r.event_id)))
      }
    } catch (error) {
      console.error('Error loading events:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Church Events</h1>
            <p className="text-gray-600">Stay connected with our faith community</p>
          </div>
          <Link href="/events/new">
            <Button size="lg" className="gap-2 bg-[#a67c52] hover:bg-[#8b6941]">
              <Plus className="w-5 h-5" />
              New Event
            </Button>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 mb-8 animate-slide-up">
          {(['all', 'upcoming', 'past'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                filter === f
                  ? 'bg-[#a67c52] text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              <Filter className="w-4 h-4" />
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-[#a67c52] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading events...</p>
            </div>
          </div>
        ) : events.length === 0 ? (
          <Card className="text-center py-12 border-gray-200">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No events found</h3>
            <p className="text-gray-600 mb-6">
              {filter === 'past'
                ? 'No past events to display'
                : 'No upcoming events scheduled. Check back soon!'}
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Link key={event.id} href={`/events/${event.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group hover:-translate-y-1">
                  {/* Event Image */}
                  {event.image_url && (
                    <div className="relative h-48 overflow-hidden rounded-t-xl bg-gray-200">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="line-clamp-2 text-[#a67c52] group-hover:text-[#8b6941] text-lg">
                      {event.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2 text-gray-600">
                      {event.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-3">
                    {/* Date and Time */}
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-[#a67c52]" />
                      <span>
                        {new Date(event.start_date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>

                    {/* Location */}
                    {event.location && (
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <MapPin className="w-4 h-4 text-[#a67c52]" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                    )}

                    {/* RSVPs */}
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <Users className="w-4 h-4 text-[#a67c52]" />
                      <span>{event.rsvp_count || 0} attending</span>
                    </div>

                    {/* RSVP Status */}
                    <div className="pt-3 border-t border-gray-200">
                      {userRSVPs.has(event.id) ? (
                        <div className="flex items-center gap-3 text-sm text-green-600 font-medium">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          You're attending
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <ChevronRight className="w-4 h-4" />
                          View details
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
