'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, MapPin, Clock, ArrowLeft, BookOpen } from 'lucide-react'
import { LifeGroup } from '@/lib/types'

export default function LifeGroupDetailPage() {
  const params = useParams()
  const router = useRouter()
  const groupId = params.id as string

  const [group, setGroup] = useState<LifeGroup | null>(null)
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [isMember, setIsMember] = useState(false)
  const [joining, setJoining] = useState(false)

  useEffect(() => {
    loadGroupDetails()
  }, [groupId])

  const loadGroupDetails = async () => {
    setLoading(true)
    try {
      const currentUser = await getCurrentUser()
      if (!currentUser) {
        router.push('/auth/login')
        return
      }

      setUser(currentUser)

      // Load group details
      const { data: groupData, error } = await supabase
        .from('life_groups')
        .select('*')
        .eq('id', groupId)
        .single()

      if (error) throw error

      setGroup(groupData)

      // Check if user is a member
      const { data: memberCheck } = await supabase
        .from('life_group_members')
        .select('id')
        .eq('life_group_id', groupId)
        .eq('user_id', currentUser.id)
        .single()

      setIsMember(!!memberCheck)

      // Load members
      const { data: membersData } = await supabase
        .from('life_group_members')
        .select(`
          *,
          users:user_id (id, full_name, profile_photo_url)
        `)
        .eq('life_group_id', groupId)
        .limit(10)

      if (membersData) {
        setMembers(membersData)
      }
    } catch (error) {
      console.error('Error loading group:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleJoinGroup = async () => {
    if (!user || !group) return

    setJoining(true)
    try {
      const { error } = await supabase.from('life_group_members').insert({
        life_group_id: groupId,
        user_id: user.id,
        status: 'active',
      })

      if (error) throw error

      setIsMember(true)
      loadGroupDetails()
    } catch (error) {
      console.error('Error joining group:', error)
    } finally {
      setJoining(false)
    }
  }

  const handleLeaveGroup = async () => {
    if (!user || !group) return

    setJoining(true)
    try {
      const { error } = await supabase
        .from('life_group_members')
        .delete()
        .eq('life_group_id', groupId)
        .eq('user_id', user.id)

      if (error) throw error

      setIsMember(false)
      loadGroupDetails()
    } catch (error) {
      console.error('Error leaving group:', error)
    } finally {
      setJoining(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading life group...</p>
        </div>
      </div>
    )
  }

  if (!group) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8">
        <div className="max-w-2xl mx-auto">
          <Link href="/directory/life-groups">
            <Button variant="ghost" className="mb-2xl gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back to Life Groups
            </Button>
          </Link>
          <Card className="text-center py-12">
            <p className="text-text-secondary">Life group not found</p>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header Image */}
      <div className="relative h-80 bg-bg-secondary overflow-hidden">
        {group.image_url ? (
          <img
            src={group.image_url}
            alt={group.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Users className="w-24 h-24 text-text-secondary" />
          </div>
        )}

        <div className="absolute top-4 left-4">
          <Link href="/directory/life-groups">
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
        <h1 className="text-4xl font-bold text-text mb-lg">{group.name}</h1>
        {group.description && (
          <p className="text-lg text-text-secondary mb-2xl">{group.description}</p>
        )}

        {/* Join/Leave Button */}
        {!isMember && !group.is_full && (
          <Button
            onClick={handleJoinGroup}
            disabled={joining}
            size="lg"
            className="mb-2xl"
          >
            {joining ? 'Joining...' : 'Join This Group'}
          </Button>
        )}
        {isMember && (
          <Button
            onClick={handleLeaveGroup}
            disabled={joining}
            variant="secondary"
            size="lg"
            className="mb-2xl"
          >
            {joining ? 'Leaving...' : 'Leave Group'}
          </Button>
        )}
        {group.is_full && (
          <div className="mb-2xl p-lg bg-red-50 border border-error rounded-lg">
            <p className="text-error font-semibold">This group is currently full.</p>
            <p className="text-error text-sm">Contact a leader if you'd like to join.</p>
          </div>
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
              {group.meeting_day ? (
                <>
                  <div>
                    <p className="text-sm text-text-secondary mb-sm">Day</p>
                    <p className="font-semibold text-text">{group.meeting_day}</p>
                  </div>
                  {group.meeting_time && (
                    <div>
                      <p className="text-sm text-text-secondary mb-sm">Time</p>
                      <p className="font-semibold text-text">{group.meeting_time}</p>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-text-secondary">Not scheduled</p>
              )}
            </CardContent>
          </Card>

          {/* Membership */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <Users className="w-5 h-5 text-primary" />
                Membership
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <p className="text-sm text-text-secondary mb-md">Members</p>
                <p className="text-3xl font-bold text-primary mb-md">
                  {group.current_count} / {group.max_capacity || '∞'}
                </p>
                {group.is_full && (
                  <div className="text-sm font-semibold text-error">
                    Group is full
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Location */}
        {group.meeting_location && (
          <Card className="mb-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <MapPin className="w-5 h-5 text-primary" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-text mb-md">
                {group.meeting_location}
              </p>
              {group.address && (
                <p className="text-sm text-text-secondary mb-md">{group.address}</p>
              )}
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  if (group.meeting_location) {
                    window.open(
                      `https://maps.google.com/?q=${encodeURIComponent(
                        group.meeting_location
                      )}`,
                      '_blank'
                    )
                  }
                }}
              >
                View Map
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Current Study */}
        {group.current_study && (
          <Card className="mb-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <BookOpen className="w-5 h-5 text-primary" />
                Current Study
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-semibold text-text">{group.current_study}</p>
            </CardContent>
          </Card>
        )}

        {/* Members */}
        {members.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Group Members</CardTitle>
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
                    <span className="font-medium text-text">
                      {member.users?.full_name || 'Unknown'}
                    </span>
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
