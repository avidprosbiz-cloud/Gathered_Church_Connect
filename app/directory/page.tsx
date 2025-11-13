'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Users,
  BookOpen,
  Users2,
  UserCheck,
  ChevronRight,
} from 'lucide-react'

export default function DirectoryPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
    } catch (err) {
      console.error('Auth check failed:', err)
      router.push('/auth/login')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#a67c52] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  const directoryItems = [
    {
      title: 'Ministries',
      description: 'Explore and join church ministries',
      icon: Users,
      href: '/directory/ministries',
      color: 'from-[#a67c52] to-[#8b6941]',
    },
    {
      title: 'Life Groups',
      description: 'Find and join a small group',
      icon: Users2,
      href: '/directory/life-groups',
      color: 'from-[#2d5a6a] to-[#4a7a8f]',
    },
    {
      title: 'Staff',
      description: 'Meet our church staff',
      icon: UserCheck,
      href: '/directory/staff',
      color: 'from-[#d4a574] to-[#a67c52]',
    },
    {
      title: 'Members',
      description: 'Connect with church members',
      icon: BookOpen,
      href: '/directory/members',
      color: 'from-[#c9a876] to-[#8b6941]',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg-secondary via-background to-bg-secondary p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Directory</h1>
          <p className="text-lg text-gray-600">
            Explore and connect with your church community
          </p>
        </div>

        {/* Directory Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16 animate-slide-up">
          {directoryItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group overflow-hidden hover:-translate-y-1">
                  {/* Header Gradient */}
                  <div
                    className={`h-32 bg-gradient-to-br ${item.color} flex items-center justify-center`}
                  >
                    <Icon className="w-16 h-16 text-white opacity-90 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <CardHeader>
                    <CardTitle className="text-2xl group-hover:text-[#a67c52] transition-colors text-gray-900">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600">{item.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex items-center gap-2 text-[#a67c52] font-medium group-hover:gap-3 transition-all">
                      Explore
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* Coming Soon */}
        <div className="pt-8 border-t border-gray-300 animate-slide-up">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Coming Soon</h2>
          <div className="grid md:grid-cols-2 gap-8 opacity-60">
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Prayer Chain</CardTitle>
                <CardDescription className="text-gray-600">
                  Request and share prayer requests with the community
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-gray-200">
              <CardHeader>
                <CardTitle className="text-gray-900">Volunteer Opportunities</CardTitle>
                <CardDescription className="text-gray-600">
                  Sign up for volunteer roles and events
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
