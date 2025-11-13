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
    <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">Announcements</h1>
            <p className="text-gray-600">Stay updated with church news and updates</p>
          </div>
          <Link href="/announcements/new">
            <Button size="lg" className="gap-2 bg-[#a67c52] hover:bg-[#8b6941]">
              <Plus className="w-5 h-5" />
              New
            </Button>
          </Link>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-3 animate-slide-up">
          {(['all', 'urgent', 'high', 'general'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 whitespace-nowrap ${
                filter === f
                  ? 'bg-[#a67c52] text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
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
              <div className="w-12 h-12 border-4 border-[#a67c52] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-600">Loading announcements...</p>
            </div>
          </div>
        ) : announcements.length === 0 ? (
          <Card className="text-center py-12 border-gray-200">
            <Bell className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No announcements</h3>
            <p className="text-gray-600">
              No announcements to display at this time. Check back soon!
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <Link key={announcement.id} href={`/announcements/${announcement.id}`}>
                <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group overflow-hidden hover:-translate-y-1">
                  {/* Image */}
                  {announcement.image_url && (
                    <div className="relative h-40 overflow-hidden bg-gray-200">
                      <img
                        src={announcement.image_url}
                        alt={announcement.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          {announcement.is_pinned && (
                            <Star className="w-5 h-5 text-[#d4a574] fill-[#d4a574]" />
                          )}
                          <span
                            className={`text-xs font-semibold px-3 py-1 rounded-full ${
                              announcement.priority === 'urgent'
                                ? 'bg-red-100 text-red-700'
                                : announcement.priority === 'high'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {announcement.priority.charAt(0).toUpperCase() +
                              announcement.priority.slice(1)}
                          </span>
                        </div>
                        <CardTitle className="text-xl group-hover:text-[#a67c52] transition-colors text-gray-900">
                          {announcement.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-gray-600 line-clamp-2">
                      {announcement.content}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <div className="text-xs text-gray-600">
                        {new Date(announcement.created_at).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </div>
                      {announcement.expires_at &&
                        new Date(announcement.expires_at) > new Date() && (
                          <div className="text-xs text-amber-700 bg-amber-100 px-3 py-1 rounded">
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
