'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, MapPin, Clock, ArrowLeft } from 'lucide-react'
import { LifeGroup } from '@/lib/types'

export default function LifeGroupsPage() {
  const router = useRouter()
  const [groups, setGroups] = useState<LifeGroup[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLifeGroups()
  }, [])

  const loadLifeGroups = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      const { data, error } = await supabase
        .from('life_groups')
        .select('*')
        .order('name')

      if (error) throw error

      setGroups(data || [])
    } catch (error) {
      console.error('Error loading life groups:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-2xl">
          <h1 className="text-4xl font-bold text-text mb-md">Life Groups</h1>
          <p className="text-text-secondary">
            Find and join a small group for fellowship and growth
          </p>
        </div>

        {/* Back to Directory */}
        <Link href="/directory">
          <Button variant="ghost" className="mb-2xl gap-md">
            <ArrowLeft className="w-4 h-4" />
            Back to Directory
          </Button>
        </Link>

        {/* Life Groups Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
              <p className="text-text-secondary">Loading life groups...</p>
            </div>
          </div>
        ) : groups.length === 0 ? (
          <Card className="text-center py-12">
            <Users className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
            <h3 className="text-xl font-semibold text-text mb-md">No life groups</h3>
            <p className="text-text-secondary">
              Check back soon for available life groups.
            </p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2xl">
            {groups.map((group) => (
              <Link key={group.id} href={`/directory/life-groups/${group.id}`}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group">
                  {/* Image */}
                  {group.image_url && (
                    <div className="relative h-40 overflow-hidden rounded-t-xl bg-bg-secondary">
                      <img
                        src={group.image_url}
                        alt={group.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}

                  <CardHeader>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {group.name}
                    </CardTitle>
                    {group.description && (
                      <CardDescription className="line-clamp-2">
                        {group.description}
                      </CardDescription>
                    )}
                  </CardHeader>

                  <CardContent className="space-y-md">
                    {/* Members */}
                    <div className="flex items-center gap-md text-sm">
                      <Users className="w-4 h-4 text-text-secondary" />
                      <span className="text-text">
                        {group.current_count} / {group.max_capacity || '∞'} members
                      </span>
                      {group.is_full && (
                        <span className="ml-auto text-xs font-semibold text-error bg-red-100 px-md py-sm rounded">
                          Full
                        </span>
                      )}
                    </div>

                    {/* Meeting Time */}
                    {group.meeting_day && (
                      <div className="flex items-center gap-md text-sm text-text-secondary">
                        <Clock className="w-4 h-4" />
                        <span>
                          {group.meeting_day}
                          {group.meeting_time && ` at ${group.meeting_time}`}
                        </span>
                      </div>
                    )}

                    {/* Location */}
                    {group.meeting_location && (
                      <div className="flex items-center gap-md text-sm text-text-secondary">
                        <MapPin className="w-4 h-4" />
                        <span className="line-clamp-1">{group.meeting_location}</span>
                      </div>
                    )}

                    {/* Study */}
                    {group.current_study && (
                      <div className="pt-md border-t border-border">
                        <p className="text-xs text-text-secondary mb-sm">Current Study</p>
                        <p className="font-medium text-text line-clamp-1">
                          {group.current_study}
                        </p>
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
