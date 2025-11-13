'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, MapPin, Users, Share2, ArrowLeft } from 'lucide-react'
import { Event } from '@/lib/types'

export default function EventDetailPage() {
  const params = useParams()
  const router = useRouter()
  const eventId = params.id as string

  const [event, setEvent] = useState<Event | null>(null)
  const [loading, setLoading] = useState(true)
  const [rsvpLoading, setRsvpLoading] = useState(false)
  const [hasRSVPed, setHasRSVPed] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [rsvpList, setRsvpList] = useState<any[]>([])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    loadEventDetails()
  }, [eventId])

  const loadEventDetails = async () => {
    setLoading(true)
    try {
      const currentUser = await getCurrentUser()
      if (!currentUser) {
        router.push('/auth/login')
        return
      }
      setUser(currentUser)

      // Fetch event details
      const { data: eventData, error } = await supabase
        .from('events')
        .select('*')
        .eq('id', eventId)
        .single()

      if (error) throw error
      setEvent(eventData)

      // Check if user has RSVP'd
      const { data: rsvpData } = await supabase
        .from('event_rsvps')
        .select('id')
        .eq('event_id', eventId)
        .eq('user_id', currentUser.id)
        .single()

      setHasRSVPed(!!rsvpData)

      // Load RSVP list
      const { data: rsvpsData } = await supabase
        .from('event_rsvps')
        .select('user_id, users(full_name, avatar_url)')
        .eq('event_id', eventId)
        .limit(10)

      setRsvpList(rsvpsData || [])
    } catch (error) {
      console.error('Error loading event:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRSVP = async () => {
    if (!user) return

    setRsvpLoading(true)
    try {
      if (hasRSVPed) {
        // Remove RSVP
        const { error } = await supabase
          .from('event_rsvps')
          .delete()
          .eq('event_id', eventId)
          .eq('user_id', user.id)

        if (error) throw error

        // Update event RSVP count
        if (event) {
          setEvent({
            ...event,
            rsvp_count: Math.max(0, (event.rsvp_count || 1) - 1),
          })
        }

        setHasRSVPed(false)
      } else {
        // Add RSVP
        const { error } = await supabase.from('event_rsvps').insert({
          event_id: eventId,
          user_id: user.id,
        })

        if (error) throw error

        // Update event RSVP count
        if (event) {
          setEvent({
            ...event,
            rsvp_count: (event.rsvp_count || 0) + 1,
          })
        }

        setHasRSVPed(true)
      }

      // Reload RSVP list
      loadEventDetails()
    } catch (error) {
      console.error('Error updating RSVP:', error)
    } finally {
      setRsvpLoading(false)
    }
  }

  const shareEvent = async () => {
    const eventUrl = `${window.location.origin}/events/${eventId}`
    if (navigator.share) {
      try {
        await navigator.share({
          title: event?.title,
          text: event?.description,
          url: eventUrl,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(eventUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading event...</p>
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Link href="/events">
            <Button variant="ghost" className="mb-2xl gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back to Events
            </Button>
          </Link>
          <Card className="text-center py-12">
            <p className="text-text-secondary">Event not found</p>
          </Card>
        </div>
      </div>
    )
  }

  const eventDate = new Date(event.start_date)
  const eventEndDate = event.end_date ? new Date(event.end_date) : null

  return (
    <div className="min-h-screen bg-background">
      {/* Event Image Header */}
      <div className="relative h-80 bg-bg-secondary overflow-hidden">
        {event.image_url ? (
          <img
            src={event.image_url}
            alt={event.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Calendar className="w-24 h-24 text-text-secondary" />
          </div>
        )}

        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <Link href="/events">
            <Button variant="ghost" className="bg-white/80 hover:bg-white gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        {/* Title and Actions */}
        <div className="mb-2xl">
          <h1 className="text-4xl font-bold text-text mb-lg">{event.title}</h1>
          <p className="text-lg text-text-secondary mb-2xl">{event.description}</p>

          <div className="flex flex-col sm:flex-row gap-md">
            <Button
              size="lg"
              onClick={handleRSVP}
              disabled={rsvpLoading}
              variant={hasRSVPed ? 'secondary' : 'default'}
              className="flex-1 sm:flex-initial"
            >
              {rsvpLoading ? 'Updating...' : hasRSVPed ? 'Cancel RSVP' : 'RSVP Now'}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={shareEvent}
              className="flex-1 sm:flex-initial gap-md"
            >
              <Share2 className="w-4 h-4" />
              {copied ? 'Copied!' : 'Share'}
            </Button>
          </div>
        </div>

        {/* Event Details */}
        <div className="grid md:grid-cols-3 gap-2xl mb-2xl">
          {/* Date and Time */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md text-lg">
                <Calendar className="w-5 h-5 text-primary" />
                Date & Time
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-md">
              <div>
                <p className="text-sm text-text-secondary mb-sm">Start</p>
                <p className="font-semibold text-text">
                  {eventDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                  })}
                </p>
                <p className="text-primary font-medium">
                  {eventDate.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              {eventEndDate && (
                <div className="pt-md border-t border-border">
                  <p className="text-sm text-text-secondary mb-sm">End</p>
                  <p className="font-semibold text-text">
                    {eventEndDate.toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Location */}
          {event.location && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-md text-lg">
                  <MapPin className="w-5 h-5 text-primary" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-text mb-md">{event.location}</p>
                {event.location && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (event.location) {
                        window.open(
                          `https://maps.google.com/?q=${encodeURIComponent(event.location)}`,
                          '_blank'
                        )
                      }
                    }}
                  >
                    View Map
                  </Button>
                )}
              </CardContent>
            </Card>
          )}

          {/* Attendance */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md text-lg">
                <Users className="w-5 h-5 text-primary" />
                Attendance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-primary mb-md">
                {event.rsvp_count || 0}
              </p>
              <p className="text-sm text-text-secondary">
                {event.rsvp_count === 1 ? 'person' : 'people'} attending
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Description */}
        {event.full_description && (
          <Card className="mb-2xl">
            <CardHeader>
              <CardTitle>About This Event</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none text-text">
                <p className="whitespace-pre-wrap">{event.full_description}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* RSVPs List */}
        {rsvpList.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>People Attending</CardTitle>
              <CardDescription>
                Showing {rsvpList.length} of {event.rsvp_count || 0}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-md">
                {rsvpList.map((rsvp) => (
                  <div
                    key={rsvp.user_id}
                    className="flex items-center gap-md p-md bg-bg-secondary rounded-lg"
                  >
                    {rsvp.users?.avatar_url ? (
                      <img
                        src={rsvp.users.avatar_url}
                        alt={rsvp.users?.full_name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                        {rsvp.users?.full_name?.charAt(0).toUpperCase() || '?'}
                      </div>
                    )}
                    <span className="font-medium text-text">
                      {rsvp.users?.full_name || 'Unknown'}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
