'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser, signOut } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Calendar, Heart, Users, BookOpen, LogOut } from 'lucide-react'
import type { User } from '@/lib/types'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadUser = async () => {
      const currentUser = await getCurrentUser()
      if (!currentUser) {
        router.push('/auth/login')
        return
      }
      setUser(currentUser)
      setLoading(false)
    }

    loadUser()
  }, [router])

  const handleSignOut = async () => {
    await signOut()
    router.push('/')
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p>Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">Church Connect</h1>
              <p className="text-sm text-gray-600">Welcome back, {user.full_name}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Actions */}
        <h2 className="text-xl font-semibold mb-6">Quick Access</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <Link href="/events">
            <Card className="hover:shadow-lg cursor-pointer transition-shadow">
              <CardContent className="p-6 text-center">
                <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="font-semibold">Events</h3>
                <p className="text-sm text-gray-600">Browse upcoming events</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/give">
            <Card className="hover:shadow-lg cursor-pointer transition-shadow">
              <CardContent className="p-6 text-center">
                <Heart className="w-8 h-8 text-red-600 mx-auto mb-2" />
                <h3 className="font-semibold">Give</h3>
                <p className="text-sm text-gray-600">Make a donation</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/life-groups">
            <Card className="hover:shadow-lg cursor-pointer transition-shadow">
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <h3 className="font-semibold">Life Groups</h3>
                <p className="text-sm text-gray-600">Find your group</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/announcements">
            <Card className="hover:shadow-lg cursor-pointer transition-shadow">
              <CardContent className="p-6 text-center">
                <BookOpen className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <h3 className="font-semibold">Announcements</h3>
                <p className="text-sm text-gray-600">Stay updated</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* User Info Card */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold mb-6">Profile</h2>
          <Card>
            <CardHeader>
              <CardTitle>Your Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-600">Full Name</label>
                <p className="text-lg text-gray-900">{user.full_name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <p className="text-lg text-gray-900">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Phone</label>
                <p className="text-lg text-gray-900">{user.phone || 'Not set'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Role</label>
                <p className="text-lg text-gray-900 capitalize">{user.role}</p>
              </div>
              <Link href="/profile">
                <Button variant="outline" className="mt-4">Edit Profile</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Admin Access */}
        {user.role === 'super_admin' || user.role === 'staff' ? (
          <div className="mb-12">
            <h2 className="text-xl font-semibold mb-6">Admin</h2>
            <Card>
              <CardHeader>
                <CardTitle>Admin Panel</CardTitle>
                <CardDescription>Manage church content and users</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/admin">
                  <Button>Go to Admin Dashboard</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        ) : null}
      </main>
    </div>
  )
}
