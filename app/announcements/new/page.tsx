'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'

export default function NewAnnouncementPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [authorized, setAuthorized] = useState(false)
  const [error, setError] = useState('')

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    priority: 'general' as 'urgent' | 'high' | 'general',
    category: '',
    image_url: '',
    is_pinned: false,
    expires_date: '',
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
        router.push('/announcements')
      }
    } catch (err) {
      console.error('Authorization check failed:', err)
      router.push('/auth/login')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }))
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const user = await getCurrentUser()
      if (!user) throw new Error('User not authenticated')

      const expiresDate = formData.expires_date
        ? new Date(formData.expires_date).toISOString()
        : null

      const { data, error: insertError } = await supabase
        .from('announcements')
        .insert({
          title: formData.title,
          content: formData.content,
          priority: formData.priority,
          category: formData.category || null,
          image_url: formData.image_url || null,
          is_pinned: formData.is_pinned,
          expires_at: expiresDate,
          created_by: user.id,
        })
        .select()

      if (insertError) throw insertError

      if (data && data.length > 0) {
        router.push(`/announcements/${data[0].id}`)
      }
    } catch (err: any) {
      console.error('Error creating announcement:', err)
      setError(err.message || 'Failed to create announcement')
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
            <p className="text-text-secondary mb-lg">
              You are not authorized to create announcements.
            </p>
            <Link href="/announcements">
              <Button variant="outline" className="w-full">
                Back to Announcements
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
        <Link href="/announcements">
          <Button variant="ghost" className="mb-2xl gap-md">
            <ArrowLeft className="w-4 h-4" />
            Back to Announcements
          </Button>
        </Link>

        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Create New Announcement</CardTitle>
            <CardDescription>
              Post an announcement to keep your church community informed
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
                  Title *
                </label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Weekly Bible Study Schedule"
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Content */}
              <div className="space-y-md">
                <label htmlFor="content" className="block text-sm font-medium text-text">
                  Content *
                </label>
                <textarea
                  id="content"
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  placeholder="Write your announcement here..."
                  rows={6}
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                />
              </div>

              {/* Priority */}
              <div className="space-y-md">
                <label htmlFor="priority" className="block text-sm font-medium text-text">
                  Priority *
                </label>
                <select
                  id="priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text"
                >
                  <option value="general">General</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              {/* Category */}
              <div className="space-y-md">
                <label htmlFor="category" className="block text-sm font-medium text-text">
                  Category
                </label>
                <input
                  id="category"
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="e.g., Worship, Ministry, Event"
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

              {/* Expiry Date */}
              <div className="space-y-md">
                <label htmlFor="expires_date" className="block text-sm font-medium text-text">
                  Expires (optional)
                </label>
                <input
                  id="expires_date"
                  type="date"
                  name="expires_date"
                  value={formData.expires_date}
                  onChange={handleInputChange}
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text"
                />
              </div>

              {/* Pin Announcement */}
              <div className="space-y-md">
                <label className="flex items-center gap-md cursor-pointer">
                  <input
                    type="checkbox"
                    name="is_pinned"
                    checked={formData.is_pinned}
                    onChange={handleInputChange}
                    className="w-5 h-5 rounded border-border cursor-pointer"
                  />
                  <span className="text-sm font-medium text-text">
                    Pin this announcement to the top
                  </span>
                </label>
              </div>

              {/* Actions */}
              <div className="flex gap-md pt-lg border-t border-border">
                <Button
                  type="submit"
                  disabled={submitting}
                  className="flex-1"
                  size="lg"
                >
                  {submitting ? 'Creating...' : 'Create Announcement'}
                </Button>
                <Link href="/announcements" className="flex-1">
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
