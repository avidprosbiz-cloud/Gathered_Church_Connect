'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, MapPin, Clock, Mail, ArrowLeft } from 'lucide-react'
import { Ministry } from '@/lib/types'

export default function MinistriesPage() {
  const router = useRouter()
  const [ministries, setMinistries] = useState<Ministry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMinistries()
  }, [])

  const loadMinistries = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      const { data, error } = await supabase
        .from('ministries')
        .select('*')
        .eq('is_active', true)
        .order('name')

      if (error) throw error

      setMinistries(data || [])
    } catch (error) {
      console.error('Error loading ministries:', error)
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
            <h1 className="text-4xl font-bold text-text mb-md">Ministries</h1>
            <p className="text-text-secondary">Explore ways to serve in our church</p>
          </div>
        </div>

        {/* Back to Directory */}
        <Link href="/directory">
          <Button variant="ghost" className="mb-2xl gap-md">
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </Button>
        </Link>

        {/* Ministries Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
              <p className="text-text-secondary">Loading ministries...</p>
            </div>
          </div>
        ) : ministries.length === 0 ? (
          <Card className="text-center py-12">
            <Users className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
            <h3 className="text-xl font-semibold text-text mb-md">No ministries</h3>
            <p className="text-text-secondary">
              Check back soon for ministry information.
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2xl">
            {ministries.map((ministry) => (
              <Link key={ministry.id} href={`/directory/ministries/${ministry.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  {/* Image */}
                  {ministry.image_url && (
                    <div className="relative h-40 overflow-hidden rounded-t-xl bg-bg-secondary">
                      <img
                        src={ministry.image_url}
                        alt={ministry.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {ministry.name}
                    </CardTitle>
                    {ministry.description && (
                      <CardDescription className="line-clamp-2">
                        {ministry.description}
                      </CardDescription>
                    )}
                  </CardHeader>

                  <CardContent className="space-y-md">
                    {/* Meeting Time */}
                    {ministry.meeting_day && (
                      <div className="flex items-center gap-md text-sm text-text-secondary">
                        <Clock className="w-4 h-4" />
                        <span>
                          {ministry.meeting_day}
                          {ministry.meeting_time && ` at ${ministry.meeting_time}`}
                        </span>
                      </div>
                    )}

                    {/* Location */}
                    {ministry.meeting_location && (
                      <div className="flex items-center gap-md text-sm text-text-secondary">
                        <MapPin className="w-4 h-4" />
                        <span>{ministry.meeting_location}</span>
                      </div>
                    )}

                    {/* Contact */}
                    {(ministry.contact_email || ministry.contact_phone) && (
                      <div className="pt-md border-t border-border space-y-md">
                        {ministry.contact_email && (
                          <div className="flex items-center gap-md text-sm">
                            <Mail className="w-4 h-4 text-primary" />
                            <a
                              href={`mailto:${ministry.contact_email}`}
                              className="text-primary hover:underline"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {ministry.contact_email}
                            </a>
                          </div>
                        )}
                        {ministry.contact_phone && (
                          <div className="flex items-center gap-md text-sm text-text-secondary">
                            <span className="font-medium">{ministry.contact_phone}</span>
                          </div>
                        )}
                      </div>
                    )}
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
