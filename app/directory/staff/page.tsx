'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Mail, MapPin, ArrowLeft, UserCheck } from 'lucide-react'
import { StaffMember } from '@/lib/types'

interface StaffWithUser extends StaffMember {
  users?: {
    full_name: string
    profile_photo_url?: string
    email: string
  }
}

export default function StaffPage() {
  const router = useRouter()
  const [staff, setStaff] = useState<StaffWithUser[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStaff()
  }, [])

  const loadStaff = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      const { data, error } = await supabase
        .from('staff_directory')
        .select(`
          *,
          users:user_id (full_name, profile_photo_url, email)
        `)
        .order('display_order', { ascending: true })

      if (error) throw error

      setStaff(data || [])
    } catch (error) {
      console.error('Error loading staff:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-2xl">
          <h1 className="text-4xl font-bold text-text mb-md">Church Staff</h1>
          <p className="text-text-secondary">Meet the dedicated team serving our community</p>
        </div>

        {/* Back to Directory */}
        <Link href="/directory">
          <Button variant="ghost" className="mb-2xl gap-md">
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </Button>
        </Link>

        {/* Staff Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
              <p className="text-text-secondary">Loading staff...</p>
            </div>
          </div>
        ) : staff.length === 0 ? (
          <Card className="text-center py-12">
            <UserCheck className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
            <h3 className="text-xl font-semibold text-text mb-md">No staff members</h3>
            <p className="text-text-secondary">Check back soon.</p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2xl">
            {staff.map((member) => (
              <Card
                key={member.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-200"
              >
                {/* Profile Image */}
                <div className="relative h-48 bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center overflow-hidden">
                  {member.users?.profile_photo_url ? (
                    <img
                      src={member.users.profile_photo_url}
                      alt={member.users?.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center text-white text-6xl font-bold">
                      {member.users?.full_name?.charAt(0).toUpperCase() || '?'}
                    </div>
                  )}
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">
                    {member.users?.full_name}
                  </CardTitle>
                  {member.title && (
                    <p className="text-sm font-semibold text-primary mt-md">
                      {member.title}
                    </p>
                  )}
                  {member.department && (
                    <p className="text-xs text-text-secondary uppercase tracking-wide">
                      {member.department}
                    </p>
                  )}
                </CardHeader>

                <CardContent className="space-y-md">
                  {/* Bio */}
                  {member.bio && (
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {member.bio}
                    </p>
                  )}

                  {/* Contact Info */}
                  <div className="space-y-md pt-md border-t border-border">
                    {member.users?.email && (
                      <a
                        href={`mailto:${member.users.email}`}
                        className="flex items-center gap-md text-sm text-primary hover:underline"
                      >
                        <Mail className="w-4 h-4" />
                        {member.users.email}
                      </a>
                    )}

                    {member.office_location && (
                      <div className="flex items-center gap-md text-sm text-text-secondary">
                        <MapPin className="w-4 h-4" />
                        {member.office_location}
                      </div>
                    )}
                  </div>

                  {/* Areas of Ministry */}
                  {member.areas_of_ministry && member.areas_of_ministry.length > 0 && (
                    <div className="pt-md border-t border-border">
                      <p className="text-xs text-text-secondary font-semibold mb-md">
                        Areas of Ministry
                      </p>
                      <div className="flex flex-wrap gap-md">
                        {member.areas_of_ministry.map((area) => (
                          <span
                            key={area}
                            className="text-xs bg-bg-secondary text-text px-md py-sm rounded-full"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Office Hours */}
                  {member.office_hours && (
                    <div className="pt-md border-t border-border">
                      <p className="text-xs text-text-secondary font-semibold mb-md">
                        Office Hours
                      </p>
                      <p className="text-sm text-text">{member.office_hours}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
