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
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading...</p>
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
      color: 'from-primary to-primary-dark',
    },
    {
      title: 'Life Groups',
      description: 'Find and join a small group',
      icon: Users2,
      href: '/directory/life-groups',
      color: 'from-secondary to-secondary-light',
    },
    {
      title: 'Staff',
      description: 'Meet our church staff',
      icon: UserCheck,
      href: '/directory/staff',
      color: 'from-accent to-primary',
    },
    {
      title: 'Members',
      description: 'Connect with church members',
      icon: BookOpen,
      href: '/directory/members',
      color: 'from-warning to-error',
    },
  ]

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-3xl">
          <h1 className="text-4xl font-bold text-text mb-md">Directory</h1>
          <p className="text-lg text-text-secondary">
            Explore and connect with your church community
          </p>
        </div>

        {/* Directory Grid */}
        <div className="grid md:grid-cols-2 gap-2xl">
          {directoryItems.map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.href} href={item.href}>
                <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer group overflow-hidden">
                  {/* Header Gradient */}
                  <div
                    className={`h-32 bg-gradient-to-br ${item.color} flex items-center justify-center`}
                  >
                    <Icon className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <CardHeader>
                    <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <div className="flex items-center gap-md text-primary font-medium group-hover:gap-lg transition-all">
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
        <div className="mt-3xl pt-3xl border-t border-border">
          <h2 className="text-2xl font-bold text-text mb-2xl">Coming Soon</h2>
          <div className="grid md:grid-cols-2 gap-2xl opacity-60">
            <Card>
              <CardHeader>
                <CardTitle>Prayer Chain</CardTitle>
                <CardDescription>
                  Request and share prayer requests with the community
                </CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Volunteer Opportunities</CardTitle>
                <CardDescription>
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
