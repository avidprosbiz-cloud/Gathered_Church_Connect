'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, MapPin, Clock, Mail, Phone, ArrowLeft } from 'lucide-react'
import { Ministry } from '@/lib/types'

export default function MinistryDetailPage() {
  const params = useParams()
  const router = useRouter()
  const ministryId = params.id as string

  const [ministry, setMinistry] = useState<Ministry | null>(null)
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMinistryDetails()
  }, [ministryId])

  const loadMinistryDetails = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      // Load ministry details
      const { data: ministryData, error } = await supabase
        .from('ministries')
        .select('*')
        .eq('id', ministryId)
        .single()

      if (error) throw error

      setMinistry(ministryData)

      // Load members (limit to 10 for display)
      const { data: membersData } = await supabase
        .from('ministry_members')
        .select(`
          *,
          users:user_id (id, full_name, profile_photo_url)
        `)
        .eq('ministry_id', ministryId)
        .limit(10)

      if (membersData) {
        setMembers(membersData)
      }
    } catch (error) {
      console.error('Error loading ministry:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading ministry...</p>
        </div>
      </div>
    )
  }

  if (!ministry) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Link href="/directory/ministries">
            <Button variant="ghost" className="mb-2xl gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back to Ministries
            </Button>
          </Link>
          <Card className="text-center py-12">
            <p className="text-text-secondary">Ministry not found</p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Image */}
      <div className="relative h-80 bg-bg-secondary overflow-hidden">
        {ministry.image_url ? (
          <img
            src={ministry.image_url}
            alt={ministry.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Users className="w-24 h-24 text-text-secondary" />
          </div>
        )}

        <div className="absolute top-4 left-4">
          <Link href="/directory/ministries">
            <Button variant="ghost" className="bg-white/80 hover:bg-white gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        {/* Title */}
        <h1 className="text-4xl font-bold text-text mb-lg">{ministry.name}</h1>
        {ministry.description && (
          <p className="text-lg text-text-secondary mb-2xl">{ministry.description}</p>
        )}

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-2xl mb-2xl">
          {/* Meeting Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <Clock className="w-5 h-5 text-primary" />
                Meeting Time
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-md">
              {ministry.meeting_day ? (
                <>
                  <div>
                    <p className="text-sm text-text-secondary mb-sm">Day</p>
                    <p className="font-semibold text-text">{ministry.meeting_day}</p>
                  </div>
                  {ministry.meeting_time && (
                    <div>
                      <p className="text-sm text-text-secondary mb-sm">Time</p>
                      <p className="font-semibold text-text">{ministry.meeting_time}</p>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-text-secondary">Not scheduled</p>
              )}
            </CardContent>
          </Card>

          {/* Location */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <MapPin className="w-5 h-5 text-primary" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              {ministry.meeting_location ? (
                <>
                  <p className="font-semibold text-text mb-md">
                    {ministry.meeting_location}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (ministry.meeting_location) {
                        window.open(
                          `https://maps.google.com/?q=${encodeURIComponent(
                            ministry.meeting_location
                          )}`,
                          '_blank'
                        )
                      }
                    }}
                  >
                    View Map
                  </Button>
                </>
              ) : (
                <p className="text-text-secondary">Not specified</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Info */}
        {(ministry.contact_email || ministry.contact_phone) && (
          <Card className="mb-2xl">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-md">
              {ministry.contact_email && (
                <div className="flex items-center gap-md p-md bg-bg-secondary rounded-lg">
                  <Mail className="w-5 h-5 text-primary" />
                  <a
                    href={`mailto:${ministry.contact_email}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {ministry.contact_email}
                  </a>
                </div>
              )}
              {ministry.contact_phone && (
                <div className="flex items-center gap-md p-md bg-bg-secondary rounded-lg">
                  <Phone className="w-5 h-5 text-primary" />
                  <a
                    href={`tel:${ministry.contact_phone}`}
                    className="text-primary hover:underline font-medium"
                  >
                    {ministry.contact_phone}
                  </a>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Members */}
        {members.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Ministry Members</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-md">
                {members.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-md p-md bg-bg-secondary rounded-lg"
                  >
                    {member.users?.profile_photo_url ? (
                      <img
                        src={member.users.profile_photo_url}
                        alt={member.users?.full_name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                        {member.users?.full_name?.charAt(0).toUpperCase() || '?'}
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="font-medium text-text">
                        {member.users?.full_name || 'Unknown'}
                      </p>
                      {member.role && (
                        <p className="text-sm text-text-secondary capitalize">
                          {member.role}
                        </p>
                      )}
                    </div>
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
