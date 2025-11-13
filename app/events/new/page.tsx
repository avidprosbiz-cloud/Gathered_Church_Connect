'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function NewEventPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [authorized, setAuthorized] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    full_description: '',
    start_date: '',
    start_time: '',
    end_date: '',
    end_time: '',
    location: '',
    image_url: '',
    capacity: '',
  })

  useEffect(() => {
    checkAuthorization()
  }, [])

  const checkAuthorization = async () => {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      if (user.role === 'staff' || user.role === 'super_admin') {
        setAuthorized(true)
      } else {
        router.push('/events')
      }
    } catch (err) {
      console.error('Authorization check failed:', err)
      router.push('/auth/login')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('User not authenticated')

      // Combine date and time
      const startDateTime = new Date(`${formData.start_date}T${formData.start_time}`)
      const endDateTime = formData.end_date && formData.end_time
        ? new Date(`${formData.end_date}T${formData.end_time}`)
        : null

      const { data, error: insertError } = await supabase
        .from('events')
        .insert({
          title: formData.title,
          description: formData.description,
          full_description: formData.full_description || null,
          start_date: startDateTime.toISOString(),
          end_date: endDateTime?.toISOString() || null,
          location: formData.location || null,
          image_url: formData.image_url || null,
          capacity: formData.capacity ? parseInt(formData.capacity) : null,
          created_by: user.id,
          status: 'published',
        })
        .select()

      if (insertError) throw insertError

      if (data && data.length > 0) {
        router.push(`/events/${data[0].id}`)
      }
    } catch (err: any) {
      console.error('Error creating event:', err)
      setError(err.message || 'Failed to create event')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <Card className="max-w-md text-center">
          <CardContent className="pt-xl">
            <p className="text-text-secondary mb-lg">You are not authorized to create events.</p>
            <Link href="/events">
              <Button variant="outline" className="w-full">
                Back to Events
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <Link href="/events">
          <Button variant="ghost" className="mb-2xl gap-md">
            <ArrowLeft className="w-4 h-4" />
            Back to Events
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Create New Event</CardTitle>
            <CardDescription>
              Fill in the details below to create a new church event
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <div className="mb-lg p-md bg-red-50 border border-error rounded-lg text-error text-sm animate-slide-up">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-lg">
              {/* Title */}
              <div className="space-y-md">
                <label htmlFor="title" className="block text-sm font-medium text-text">
                  Event Title *
                </label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Sunday Worship Service"
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Short Description */}
              <div className="space-y-md">
                <label htmlFor="description" className="block text-sm font-medium text-text">
                  Short Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Brief overview of the event"
                  rows={2}
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Full Description */}
              <div className="space-y-md">
                <label htmlFor="full_description" className="block text-sm font-medium text-text">
                  Full Description
                </label>
                <textarea
                  id="full_description"
                  name="full_description"
                  value={formData.full_description}
                  onChange={handleInputChange}
                  placeholder="Detailed information about the event"
                  rows={4}
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Date and Time */}
              <div className="grid md:grid-cols-2 gap-lg">
                <div className="space-y-md">
                  <label htmlFor="start_date" className="block text-sm font-medium text-text">
                    Start Date *
                  </label>
                  <input
                    id="start_date"
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleInputChange}
                    required
                    className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text"
                  />
                </div>

                <div className="space-y-md">
                  <label htmlFor="start_time" className="block text-sm font-medium text-text">
                    Start Time *
                  </label>
                  <input
                    id="start_time"
                    type="time"
                    name="start_time"
                    value={formData.start_time}
                    onChange={handleInputChange}
                    required
                    className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text"
                  />
                </div>
              </div>

              {/* End Date and Time */}
              <div className="grid md:grid-cols-2 gap-lg">
                <div className="space-y-md">
                  <label htmlFor="end_date" className="block text-sm font-medium text-text">
                    End Date
                  </label>
                  <input
                    id="end_date"
                    type="date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleInputChange}
                    className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text"
                  />
                </div>

                <div className="space-y-md">
                  <label htmlFor="end_time" className="block text-sm font-medium text-text">
                    End Time
                  </label>
                  <input
                    id="end_time"
                    type="time"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleInputChange}
                    className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="space-y-md">
                <label htmlFor="location" className="block text-sm font-medium text-text">
                  Location
                </label>
                <input
                  id="location"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="e.g., Main Sanctuary, 123 Church St"
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Image URL */}
              <div className="space-y-md">
                <label htmlFor="image_url" className="block text-sm font-medium text-text">
                  Image URL
                </label>
                <input
                  id="image_url"
                  type="url"
                  name="image_url"
                  value={formData.image_url}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Capacity */}
              <div className="space-y-md">
                <label htmlFor="capacity" className="block text-sm font-medium text-text">
                  Capacity (optional)
                </label>
                <input
                  id="capacity"
                  type="number"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleInputChange}
                  min="1"
                  placeholder="e.g., 100"
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-md pt-lg border-t border-border">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-1"
                  size="lg"
                >
                  {submitting ? 'Creating...' : 'Create Event'}
                </Button>
                <Link href="/events" className="flex-1">
                  <Button variant="outline" size="lg" className="w-full">
                    Cancel
                  </Button>
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
