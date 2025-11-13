'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Users,
  Calendar,
  Bell,
  TrendingUp,
  Settings,
  LogOut,
  BarChart3,
  Activity,
  ArrowUpRight,
} from 'lucide-react'

interface DashboardStats {
  totalUsers: number
  totalEvents: number
  totalAnnouncements: number
  eventRSVPs: number
  activeLifeGroups: number
  activeMinistries: number
}

interface RecentActivity {
  id: string
  type: 'event' | 'announcement' | 'user'
  title: string
  timestamp: string
}

export default function AdminDashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([])
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)

  useEffect(() => {
    checkAuthAndLoadData()
  }, [])

  const checkAuthAndLoadData = async () => {
    setLoading(true)
    try {
      const currentUser = await getCurrentUser()
      if (!currentUser) {
        router.push('/auth/login')
        return
      }

      // Check authorization
      if (currentUser.role !== 'staff' && currentUser.role !== 'super_admin') {
        router.push('/dashboard')
        return
      }

      setUser(currentUser)
      setAuthorized(true)
      await loadDashboardData()
    } catch (err) {
      console.error('Auth check failed:', err)
      router.push('/auth/login')
    } finally {
      setLoading(false)
    }
  }

  const loadDashboardData = async () => {
    try {
      // Load users count
      const { count: usersCount } = await supabase
        .from('users')
        .select('*', { count: 'exact', head: true })

      // Load events count
      const { count: eventsCount } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true })

      // Load announcements count
      const { count: announcementsCount } = await supabase
        .from('announcements')
        .select('*', { count: 'exact', head: true })

      // Load event RSVPs
      const { count: rsvpsCount } = await supabase
        .from('event_rsvps')
        .select('*', { count: 'exact', head: true })

      // Load life groups
      const { count: groupsCount } = await supabase
        .from('life_groups')
        .select('*', { count: 'exact', head: true })

      // Load ministries
      const { count: ministriesCount } = await supabase
        .from('ministries')
        .select('*', { count: 'exact', head: true })
        .eq('is_active', true)

      setStats({
        totalUsers: usersCount || 0,
        totalEvents: eventsCount || 0,
        totalAnnouncements: announcementsCount || 0,
        eventRSVPs: rsvpsCount || 0,
        activeLifeGroups: groupsCount || 0,
        activeMinistries: ministriesCount || 0,
      })

      // Load recent activity
      const { data: events } = await supabase
        .from('events')
        .select('id, title, created_at')
        .order('created_at', { ascending: false })
        .limit(3)

      const { data: announcements } = await supabase
        .from('announcements')
        .select('id, title, created_at')
        .order('created_at', { ascending: false })
        .limit(3)

      const activity: RecentActivity[] = []

      if (events) {
        events.forEach((e) => {
          activity.push({
            id: e.id,
            type: 'event',
            title: `Event: ${e.title}`,
            timestamp: e.created_at,
          })
        })
      }

      if (announcements) {
        announcements.forEach((a) => {
          activity.push({
            id: a.id,
            type: 'announcement',
            title: `Announcement: ${a.title}`,
            timestamp: a.created_at,
          })
        })
      }

      // Sort by timestamp and take top 5
      activity.sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      setRecentActivity(activity.slice(0, 5))
    } catch (error) {
      console.error('Error loading dashboard data:', error)
    }
  }

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      router.push('/')
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#a67c52] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary p-4 md:p-8 flex items-center justify-center">
        <Card className="max-w-md text-center border-gray-200">
          <CardContent className="pt-6">
            <p className="text-gray-600 mb-6">
              You do not have permission to access the admin dashboard.
            </p>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Back to Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="animate-fade-in">
            <h1 className="text-2xl font-bold text-[#a67c52]">Admin Dashboard</h1>
            <p className="text-sm text-gray-600 mt-1">
              Welcome back, {user?.full_name}
            </p>
          </div>
          <div className="flex items-center gap-md">
            <Link href="/admin/settings">
              <Button variant="ghost" size="sm" className="gap-md">
                <Settings className="w-4 h-4" />
                Settings
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-md text-error hover:bg-red-50"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 animate-slide-up">
          {/* Total Users */}
          <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Total Users
                  </p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">
                    {stats?.totalUsers || 0}
                  </p>
                </div>
                <div className="p-3 bg-[#a67c52]/10 rounded-lg">
                  <Users className="w-6 h-6 text-[#a67c52]" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-green-600">
                <ArrowUpRight className="w-4 h-4" />
                <span>Active community members</span>
              </div>
            </CardContent>
          </Card>

          {/* Total Events */}
          <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Events
                  </p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">
                    {stats?.totalEvents || 0}
                  </p>
                </div>
                <div className="p-3 bg-[#2d5a6a]/10 rounded-lg">
                  <Calendar className="w-6 h-6 text-[#2d5a6a]" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-green-600">
                <ArrowUpRight className="w-4 h-4" />
                <span>{stats?.eventRSVPs || 0} total RSVPs</span>
              </div>
            </CardContent>
          </Card>

          {/* Total Announcements */}
          <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Announcements
                  </p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">
                    {stats?.totalAnnouncements || 0}
                  </p>
                </div>
                <div className="p-3 bg-[#d4a574]/10 rounded-lg">
                  <Bell className="w-6 h-6 text-[#d4a574]" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-gray-600">
                <Activity className="w-4 h-4" />
                <span>Recent updates</span>
              </div>
            </CardContent>
          </Card>

          {/* Life Groups */}
          <Card className="hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600 font-medium">
                    Life Groups
                  </p>
                  <p className="text-4xl font-bold text-gray-900 mt-2">
                    {stats?.activeLifeGroups || 0}
                  </p>
                </div>
                <div className="p-3 bg-[#a67c52]/10 rounded-lg">
                  <Users className="w-6 h-6 text-[#a67c52]" />
                </div>
              </div>
              <div className="flex items-center gap-2 mt-4 text-xs text-gray-600">
                <Activity className="w-4 h-4" />
                <span>Active groups</span>
              </div>
            </CardContent>
          </Card>

          {/* Ministries */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-text-secondary font-medium">
                    Ministries
                  </p>
                  <p className="text-4xl font-bold text-text mt-md">
                    {stats?.activeMinistries || 0}
                  </p>
                </div>
                <div className="p-md bg-secondary/10 rounded-lg">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                </div>
              </div>
              <div className="flex items-center gap-md mt-lg text-xs text-text-secondary">
                <Activity className="w-4 h-4" />
                <span>Active ministries</span>
              </div>
            </CardContent>
          </Card>

          {/* Analytics */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardContent className="pt-xl">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-text-secondary font-medium">
                    Engagement
                  </p>
                  <p className="text-4xl font-bold text-text mt-md">
                    {stats?.eventRSVPs && stats?.totalEvents
                      ? Math.round(
                          (stats.eventRSVPs / (stats.totalEvents * 10)) * 100
                        )
                      : 0}
                    %
                  </p>
                </div>
                <div className="p-md bg-accent/10 rounded-lg">
                  <BarChart3 className="w-6 h-6 text-accent" />
                </div>
              </div>
              <div className="flex items-center gap-md mt-lg text-xs text-success">
                <ArrowUpRight className="w-4 h-4" />
                <span>Community participation</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-2xl">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-md">
                  <Activity className="w-5 h-5 text-primary" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                {recentActivity.length === 0 ? (
                  <p className="text-text-secondary text-center py-lg">
                    No recent activity
                  </p>
                ) : (
                  <div className="space-y-md">
                    {recentActivity.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-md bg-bg-secondary rounded-lg hover:bg-border transition-colors"
                      >
                        <div className="flex items-center gap-md">
                          <div
                            className={`w-3 h-3 rounded-full ${
                              item.type === 'event'
                                ? 'bg-secondary'
                                : item.type === 'announcement'
                                ? 'bg-accent'
                                : 'bg-primary'
                            }`}
                          ></div>
                          <div>
                            <p className="font-medium text-text text-sm">
                              {item.title}
                            </p>
                            <p className="text-xs text-text-secondary">
                              {new Date(item.timestamp).toLocaleDateString(
                                'en-US',
                                {
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                }
                              )}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            if (item.type === 'event')
                              router.push(`/events/${item.id}`)
                            else if (item.type === 'announcement')
                              router.push(`/announcements/${item.id}`)
                          }}
                        >
                          View
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-md">
              <Link href="/events/new" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-md" />
                  Create Event
                </Button>
              </Link>
              <Link href="/announcements/new" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Bell className="w-4 h-4 mr-md" />
                  Post Announcement
                </Button>
              </Link>
              <Link href="/admin/users" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-md" />
                  Manage Users
                </Button>
              </Link>
              <Link href="/directory/ministries" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="w-4 h-4 mr-md" />
                  View Ministries
                </Button>
              </Link>
              <Link href="/admin/settings" className="block">
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-md" />
                  Settings
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
