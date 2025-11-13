import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react'
import { Event } from '@/lib/types'

interface EventCardProps {
  event: Event
  hasRSVPed?: boolean
}

export function EventCard({ event, hasRSVPed }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`}>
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
            {hasRSVPed ? (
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
  )
}
