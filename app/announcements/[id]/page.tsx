'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bell, ArrowLeft, Share2, Star, AlertCircle } from 'lucide-react'
import { Announcement } from '@/lib/types'

export default function AnnouncementDetailPage() {
  const params = useParams()
  const router = useRouter()
  const announcementId = params.id as string

  const [announcement, setAnnouncement] = useState<Announcement | null>(null)
  const [loading, setLoading] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    loadAnnouncementDetails()
  }, [announcementId])

  const loadAnnouncementDetails = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      const { data, error } = await supabase
        .from('announcements')
        .select('*')
        .eq('id', announcementId)
        .single()

      if (error) throw error

      setAnnouncement(data)

      // Mark as read
      await supabase.from('announcement_reads').upsert({
        user_id: user.id,
        announcement_id: announcementId,
        read_at: new Date().toISOString(),
      })
    } catch (error) {
      console.error('Error loading announcement:', error)
    } finally {
      setLoading(false)
    }
  }

  const shareAnnouncement = async () => {
    const announcementUrl = `${window.location.origin}/announcements/${announcementId}`
    if (navigator.share) {
      try {
        await navigator.share({
          title: announcement?.title,
          text: announcement?.content,
          url: announcementUrl,
        })
      } catch (err) {
        console.error('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(announcementUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading announcement...</p>
        </div>
      </div>
    )
  }

  if (!announcement) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Link href="/announcements">
            <Button variant="ghost" className="mb-2xl gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back to Announcements
            </Button>
          </Link>
          <Card className="text-center py-12">
            <p className="text-text-secondary">Announcement not found</p>
          </Card>
        </div>
      </div>
    )
  }

  const createdDate = new Date(announcement.created_at)
  const expiresDate = announcement.expires_at ? new Date(announcement.expires_at) : null
  const isExpired = expiresDate && expiresDate < new Date()

  return (
    <div className="min-h-screen bg-background">
      {/* Header Image */}
      <div className="relative h-80 bg-bg-secondary overflow-hidden">
        {announcement.image_url ? (
          <img
            src={announcement.image_url}
            alt={announcement.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Bell className="w-24 h-24 text-text-secondary" />
          </div>
        )}

        {/* Back Button */}
        <div className="absolute top-4 left-4">
          <Link href="/announcements">
            <Button variant="ghost" className="bg-white/80 hover:bg-white gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        {/* Priority Badge and Title */}
        <div className="mb-2xl">
          <div className="flex items-center gap-md mb-lg">
            {announcement.is_pinned && (
              <div className="flex items-center gap-md">
                <Star className="w-5 h-5 text-accent fill-accent" />
                <span className="text-sm font-semibold text-accent">Pinned</span>
              </div>
            )}
            <span
              className={`text-sm font-semibold px-md py-sm rounded-full flex items-center gap-md ${
                announcement.priority === 'urgent'
                  ? 'bg-red-100 text-error'
                  : announcement.priority === 'high'
                  ? 'bg-warning/10 text-warning flex items-center gap-md'
                  : 'bg-bg-secondary text-text-secondary'
              }`}
            >
              {announcement.priority === 'urgent' && (
                <AlertCircle className="w-4 h-4" />
              )}
              {announcement.priority.charAt(0).toUpperCase() +
                announcement.priority.slice(1)}
            </span>
            {isExpired && (
              <span className="text-sm font-semibold px-md py-sm rounded-full bg-red-100 text-error">
                Expired
              </span>
            )}
          </div>

          <h1 className="text-4xl font-bold text-text mb-lg">{announcement.title}</h1>

          <div className="flex flex-col sm:flex-row gap-md mb-2xl">
            <Button
              variant="outline"
              onClick={shareAnnouncement}
              className="flex-1 sm:flex-initial gap-md"
            >
              <Share2 className="w-4 h-4" />
              {copied ? 'Copied!' : 'Share'}
            </Button>
          </div>
        </div>

        {/* Date and Expiry Info */}
        <Card className="mb-2xl">
          <CardContent className="pt-xl">
            <div className="grid md:grid-cols-2 gap-2xl">
              <div>
                <p className="text-sm text-text-secondary mb-md">Posted</p>
                <p className="font-semibold text-text">
                  {createdDate.toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
              {expiresDate && (
                <div>
                  <p className="text-sm text-text-secondary mb-md">Expires</p>
                  <p
                    className={`font-semibold ${
                      isExpired ? 'text-error' : 'text-text'
                    }`}
                  >
                    {expiresDate.toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Content */}
        <Card>
          <CardHeader>
            <CardTitle>Announcement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-lg max-w-none text-text whitespace-pre-wrap">
              {announcement.content}
            </div>
          </CardContent>
        </Card>

        {/* Category */}
        {announcement.category && (
          <div className="mt-2xl">
            <p className="text-sm text-text-secondary mb-md">Category</p>
            <div className="inline-block px-lg py-md bg-bg-secondary rounded-lg text-text font-medium">
              {announcement.category}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
