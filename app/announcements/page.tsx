'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Bell, Plus, AlertCircle, Star } from 'lucide-react'
import { Announcement } from '@/lib/types'

export default function AnnouncementsPage() {
  const router = useRouter()
  const [announcements, setAnnouncements] = useState<Announcement[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'urgent' | 'high' | 'general'>('all')

  useEffect(() => {
    loadAnnouncements()
  }, [filter])

  const loadAnnouncements = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      let query = supabase.from('announcements').select('*')

      if (filter !== 'all') {
        query = query.eq('priority', filter)
      }

      const { data, error } = await query
        .order('is_pinned', { ascending: false })
        .order('created_at', { ascending: false })

      if (error) throw error

      setAnnouncements(data || [])
    } catch (error) {
      console.error('Error loading announcements:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-2xl">
          <div>
            <h1 className="text-4xl font-bold text-text mb-md">Announcements</h1>
            <p className="text-text-secondary">Stay updated with church news and updates</p>
          </div>
          <Link href="/announcements/new">
            <Button size="lg" className="gap-md">
              <Plus className="w-5 h-5" />
              New
            </Button>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-md mb-2xl overflow-x-auto pb-md">
          {(['all', 'urgent', 'high', 'general'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex items-center gap-sm px-lg py-md rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-bg-secondary text-text hover:bg-border'
              }`}
            >
              {f === 'urgent' && <AlertCircle className="w-4 h-4" />}
              {f === 'high' && <Star className="w-4 h-4" />}
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Announcements Feed */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
              <p className="text-text-secondary">Loading announcements...</p>
            </div>
          </div>
        ) : announcements.length === 0 ? (
          <Card className="text-center py-12">
            <Bell className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
            <h3 className="text-xl font-semibold text-text mb-md">No announcements</h3>
            <p className="text-text-secondary">
              No announcements to display at this time. Check back soon!
            </p>
          </Card>
        ) : (
          <div className="space-y-lg">
            {announcements.map((announcement) => (
              <Link key={announcement.id} href={`/announcements/${announcement.id}`}>
                <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group overflow-hidden">
                  {/* Image */}
                  {announcement.image_url && (
                    <div className="relative h-40 overflow-hidden bg-bg-secondary">
                      <img
                        src={announcement.image_url}
                        alt={announcement.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <CardHeader>
                    <div className="flex items-start justify-between gap-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-md mb-md">
                          {announcement.is_pinned && (
                            <Star className="w-4 h-4 text-accent fill-accent" />
                          )}
                          <span
                            className={`text-xs font-semibold px-md py-sm rounded-full ${
                              announcement.priority === 'urgent'
                                ? 'bg-red-100 text-error'
                                : announcement.priority === 'high'
                                ? 'bg-warning/10 text-warning'
                                : 'bg-bg-secondary text-text-secondary'
                            }`}
                          >
                            {announcement.priority.charAt(0).toUpperCase() +
                              announcement.priority.slice(1)}
                          </span>
                        </div>
                        <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                          {announcement.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-md">
                    <p className="text-text-secondary line-clamp-2">
                      {announcement.content}
                    </p>

                    <div className="flex items-center justify-between pt-md border-t border-border">
                      <div className="text-xs text-text-secondary">
                        {new Date(announcement.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                      {announcement.expires_at &&
                        new Date(announcement.expires_at) > new Date() && (
                          <div className="text-xs text-warning bg-warning/10 px-md py-sm rounded">
                            Expires{' '}
                            {new Date(announcement.expires_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                            })}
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
