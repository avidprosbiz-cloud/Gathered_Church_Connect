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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-secondary via-background to-bg-secondary">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#a67c52] mx-auto mb-4"></div>
          <p className="text-gray-700">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary">
      {/* Header */}
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="animate-fade-in">
              <h1 className="text-3xl font-bold text-[#a67c52]">Church Connect</h1>
              <p className="text-sm text-gray-600 mt-1">Welcome back, {user.full_name}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleSignOut} className="hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Quick Actions */}
        <div className="mb-8 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Access</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link href="/events">
              <Card className="hover:shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-[#a67c52] to-[#8b6941] rounded-lg p-4 w-fit mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">Events</h3>
                  <p className="text-sm text-gray-600 mt-1">Browse upcoming events</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/give">
              <Card className="hover:shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-[#d4a574] to-[#c9a876] rounded-lg p-4 w-fit mx-auto mb-4">
                    <Heart className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">Give</h3>
                  <p className="text-sm text-gray-600 mt-1">Make a donation</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/directory/life-groups">
              <Card className="hover:shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-[#2d5a6a] to-[#4a7a8f] rounded-lg p-4 w-fit mx-auto mb-4">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">Life Groups</h3>
                  <p className="text-sm text-gray-600 mt-1">Find your group</p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/announcements">
              <Card className="hover:shadow-lg cursor-pointer transition-all duration-200 hover:-translate-y-1">
                <CardContent className="p-8 text-center">
                  <div className="bg-gradient-to-br from-[#c9a876] to-[#a67c52] rounded-lg p-4 w-fit mx-auto mb-4">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg text-gray-900">Announcements</h3>
                  <p className="text-sm text-gray-600 mt-1">Stay updated</p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* User Info Card */}
        <div className="mb-12 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>
          <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="border-b border-gray-200">
              <CardTitle className="text-[#a67c52]">Your Account</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div>
                <label className="text-sm font-medium text-gray-600">Full Name</label>
                <p className="text-lg text-gray-900 font-medium mt-1">{user.full_name}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Email</label>
                <p className="text-lg text-gray-900 font-medium mt-1">{user.email}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Phone</label>
                <p className="text-lg text-gray-900 font-medium mt-1">{user.phone || 'Not set'}</p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">Role</label>
                <p className="text-lg text-gray-900 font-medium mt-1 capitalize">{user.role}</p>
              </div>
              <Link href="/profile">
                <Button className="mt-2">Edit Profile</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Admin Access */}
        {user.role === 'super_admin' || user.role === 'staff' ? (
          <div className="mb-12 animate-slide-up">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Admin</h2>
            <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow bg-gradient-to-br from-white to-gray-50">
              <CardHeader className="border-b border-gray-200">
                <CardTitle className="text-[#a67c52]">Admin Panel</CardTitle>
                <CardDescription>Manage church content and users</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <Link href="/admin">
                  <Button className="bg-[#a67c52] hover:bg-[#8b6941]">Go to Admin Dashboard</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        ) : null}
      </main>
    </div>
  )
}
