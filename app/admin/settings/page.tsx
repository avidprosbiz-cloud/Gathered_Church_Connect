'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ArrowLeft,
  Bell,
  Lock,
  Palette,
  Info,
} from 'lucide-react'

export default function AdminSettingsPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [saved, setSaved] = useState(false)

  const [settings, setSettings] = useState({
    churchName: 'Church Connect',
    churchEmail: 'info@churchconnect.local',
    churchPhone: '+1 (555) 000-0000',
    churchAddress: '123 Church Street, Your City, State 12345',
  })

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    setLoading(true)
    try {
      const currentUser = await getCurrentUser()
      if (!currentUser) {
        router.push('/auth/login')
        return
      }

      if (currentUser.role !== 'staff' && currentUser.role !== 'super_admin') {
        router.push('/dashboard')
        return
      }

      setUser(currentUser)
      setAuthorized(true)
    } catch (err) {
      console.error('Auth check failed:', err)
      router.push('/auth/login')
    } finally {
      setLoading(false)
    }
  }

  const handleSettingChange = (key: string, value: string) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const handleSaveSettings = async () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
    // In a real app, you would save these settings to the database
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading settings...</p>
        </div>
      </div>
    )
  }

  if (!authorized) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <Card className="max-w-md text-center">
          <CardContent className="pt-xl">
            <p className="text-text-secondary mb-lg">
              You do not have permission to access settings.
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
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <Link href="/admin">
          <Button variant="ghost" className="mb-2xl gap-md">
            <ArrowLeft className="w-4 h-4" />
            Back to Admin
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-text mb-md">Settings</h1>
        <p className="text-text-secondary mb-3xl">
          Manage church information and admin preferences
        </p>

        {/* Success Message */}
        {saved && (
          <div className="mb-2xl p-lg bg-green-50 border border-success rounded-lg text-success text-sm animate-slide-up">
            Settings saved successfully!
          </div>
        )}

        {/* Settings Tabs */}
        <div className="space-y-2xl">
          {/* Church Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <Info className="w-5 h-5 text-primary" />
                Church Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-lg">
              <div>
                <label className="block text-sm font-medium text-text mb-md">
                  Church Name
                </label>
                <input
                  type="text"
                  value={settings.churchName}
                  onChange={(e) =>
                    handleSettingChange('churchName', e.target.value)
                  }
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-md">
                  Contact Email
                </label>
                <input
                  type="email"
                  value={settings.churchEmail}
                  onChange={(e) =>
                    handleSettingChange('churchEmail', e.target.value)
                  }
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-md">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={settings.churchPhone}
                  onChange={(e) =>
                    handleSettingChange('churchPhone', e.target.value)
                  }
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text mb-md">
                  Church Address
                </label>
                <textarea
                  value={settings.churchAddress}
                  onChange={(e) =>
                    handleSettingChange('churchAddress', e.target.value)
                  }
                  rows={3}
                  className="w-full px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <Button onClick={handleSaveSettings} className="w-full">
                Save Church Information
              </Button>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <Bell className="w-5 h-5 text-secondary" />
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-lg">
              <div className="space-y-md">
                <label className="flex items-center gap-md cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="font-medium text-text">
                    Email notifications for new events
                  </span>
                </label>

                <label className="flex items-center gap-md cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="font-medium text-text">
                    Email notifications for announcements
                  </span>
                </label>

                <label className="flex items-center gap-md cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="font-medium text-text">
                    Weekly activity digest
                  </span>
                </label>

                <label className="flex items-center gap-md cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-border"
                  />
                  <span className="font-medium text-text">
                    System alerts and updates
                  </span>
                </label>
              </div>

              <Button onClick={handleSaveSettings} variant="outline" className="w-full">
                Save Notification Preferences
              </Button>
            </CardContent>
          </Card>

          {/* Access Control */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <Lock className="w-5 h-5 text-error" />
                Access Control
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-lg">
              <div className="p-lg bg-bg-secondary rounded-lg">
                <p className="text-sm text-text-secondary mb-md">
                  <strong>Your Role:</strong>
                </p>
                <p className="text-lg font-semibold text-text capitalize">
                  {user?.role?.replace('_', ' ')}
                </p>
              </div>

              <div className="p-lg bg-bg-secondary rounded-lg">
                <p className="text-sm text-text-secondary mb-md">
                  <strong>Permissions:</strong>
                </p>
                <ul className="space-y-sm text-sm">
                  {(user?.role === 'super_admin' ||
                    user?.role === 'staff') && (
                    <>
                      <li className="flex items-center gap-md text-text">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        Create and manage events
                      </li>
                      <li className="flex items-center gap-md text-text">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        Post announcements
                      </li>
                      <li className="flex items-center gap-md text-text">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        Manage ministries and life groups
                      </li>
                    </>
                  )}
                  {user?.role === 'super_admin' && (
                    <>
                      <li className="flex items-center gap-md text-text">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        Access admin dashboard
                      </li>
                      <li className="flex items-center gap-md text-text">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        Manage user roles and permissions
                      </li>
                      <li className="flex items-center gap-md text-text">
                        <span className="w-2 h-2 bg-success rounded-full"></span>
                        Access all settings
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* System Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-md">
                <Palette className="w-5 h-5 text-accent" />
                System Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-md text-sm">
              <div className="flex justify-between py-md border-b border-border">
                <span className="text-text-secondary">Version</span>
                <span className="font-medium text-text">1.0.0</span>
              </div>
              <div className="flex justify-between py-md border-b border-border">
                <span className="text-text-secondary">Last Updated</span>
                <span className="font-medium text-text">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              <div className="flex justify-between py-md">
                <span className="text-text-secondary">Environment</span>
                <span className="font-medium text-text">Production</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
