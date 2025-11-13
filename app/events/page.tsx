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
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-2xl">
          <div>
            <h1 className="text-4xl font-bold text-text mb-md">Church Events</h1>
            <p className="text-text-secondary">Stay connected with our faith community</p>
          </div>
          <Link href="/events/new">
            <Button size="lg" className="gap-md">
              <Plus className="w-5 h-5" />
              New Event
            </Button>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-md mb-2xl">
          {(['all', 'upcoming', 'past'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex items-center gap-sm px-lg py-md rounded-lg font-medium transition-all duration-200 ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-bg-secondary text-text hover:bg-border'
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
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
              <p className="text-text-secondary">Loading events...</p>
            </div>
          </div>
        ) : events.length === 0 ? (
          <Card className="text-center py-12">
            <Calendar className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
            <h3 className="text-xl font-semibold text-text mb-md">No events found</h3>
            <p className="text-text-secondary mb-2xl">
              {filter === 'past'
                ? 'No past events to display'
                : 'No upcoming events scheduled. Check back soon!'}
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2xl">
            {events.map((event) => (
              <Link key={event.id} href={`/events/${event.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  {/* Event Image */}
                  {event.image_url && (
                    <div className="relative h-40 overflow-hidden rounded-t-xl bg-bg-secondary">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="line-clamp-2 text-primary group-hover:text-primary-dark">
                      {event.title}
                    </CardTitle>
                    <CardDescription className="line-clamp-2">
                      {event.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-md">
                    {/* Date and Time */}
                    <div className="flex items-center gap-md text-sm text-text-secondary">
                      <Calendar className="w-4 h-4" />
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
                      <div className="flex items-center gap-md text-sm text-text-secondary">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">{event.location}</span>
                      </div>
                    )}

                    {/* RSVPs */}
                    <div className="flex items-center gap-md text-sm text-text-secondary">
                      <Users className="w-4 h-4" />
                      <span>{event.rsvp_count || 0} attending</span>
                    </div>

                    {/* RSVP Status */}
                    <div className="pt-md border-t border-border">
                      {userRSVPs.has(event.id) ? (
                        <div className="flex items-center gap-md text-sm text-success font-medium">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          You're attending
                        </div>
                      ) : (
                        <div className="flex items-center gap-md text-sm text-text-secondary">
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
