'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { getCurrentUser } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Users, Search, Filter, ArrowLeft, Mail, UserCheck } from 'lucide-react'
import { User } from '@/lib/types'

export default function UsersPage() {
  const router = useRouter()
  const [users, setUsers] = useState<User[]>([])
  const [filteredUsers, setFilteredUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [authorized, setAuthorized] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState<string>('all')

  useEffect(() => {
    checkAuthAndLoadUsers()
  }, [])

  useEffect(() => {
    filterUsers()
  }, [users, searchTerm, roleFilter])

  const checkAuthAndLoadUsers = async () => {
    setLoading(true)
    try {
      const user = await getCurrentUser()
      if (!user) {
        router.push('/auth/login')
        return
      }

      if (user.role !== 'super_admin') {
        router.push('/admin')
        return
      }

      setAuthorized(true)
      await loadUsers()
    } catch (err) {
      console.error('Auth check failed:', err)
      router.push('/auth/login')
    } finally {
      setLoading(false)
    }
  }

  const loadUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setUsers(data || [])
    } catch (error) {
      console.error('Error loading users:', error)
    }
  }

  const filterUsers = () => {
    let filtered = users

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (u) =>
          u.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Role filter
    if (roleFilter !== 'all') {
      filtered = filtered.filter((u) => u.role === roleFilter)
    }

    setFilteredUsers(filtered)
  }

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      const { error } = await supabase
        .from('users')
        .update({ role: newRole })
        .eq('id', userId)

      if (error) throw error

      // Reload users
      await loadUsers()
    } catch (error) {
      console.error('Error updating user role:', error)
    }
  }

  const handleDeactivateUser = async (userId: string) => {
    if (!confirm('Are you sure you want to deactivate this user?')) return

    try {
      const { error } = await supabase
        .from('users')
        .update({ is_active: false })
        .eq('id', userId)

      if (error) throw error

      await loadUsers()
    } catch (error) {
      console.error('Error deactivating user:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 md:p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-lg"></div>
          <p className="text-text-secondary">Loading users...</p>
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
              Only super admins can manage users.
            </p>
            <Link href="/admin">
              <Button variant="outline" className="w-full">
                Back to Admin
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-2xl">
          <Link href="/admin">
            <Button variant="ghost" className="mb-2xl gap-md">
              <ArrowLeft className="w-4 h-4" />
              Back to Admin
            </Button>
          </Link>

          <h1 className="text-4xl font-bold text-text mb-md">User Management</h1>
          <p className="text-text-secondary">
            Manage user roles and permissions ({filteredUsers.length} users)
          </p>
        </div>

        {/* Filters */}
        <Card className="mb-2xl">
          <CardContent className="pt-xl">
            <div className="flex flex-col sm:flex-row gap-lg">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-lg top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              {/* Role Filter */}
              <div className="flex items-center gap-md">
                <Filter className="w-4 h-4 text-text-secondary" />
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="px-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="all">All Roles</option>
                  <option value="super_admin">Super Admin</option>
                  <option value="staff">Staff</option>
                  <option value="ministry_leader">Ministry Leader</option>
                  <option value="member">Member</option>
                  <option value="guest">Guest</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Table */}
        <Card>
          <CardContent className="pt-xl">
            {filteredUsers.length === 0 ? (
              <div className="text-center py-2xl">
                <Users className="w-12 h-12 text-text-secondary mx-auto mb-lg" />
                <p className="text-text-secondary">No users found matching your filters</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-md px-lg font-semibold text-text">
                        Name
                      </th>
                      <th className="text-left py-md px-lg font-semibold text-text">
                        Email
                      </th>
                      <th className="text-left py-md px-lg font-semibold text-text">
                        Role
                      </th>
                      <th className="text-left py-md px-lg font-semibold text-text">
                        Status
                      </th>
                      <th className="text-left py-md px-lg font-semibold text-text">
                        Joined
                      </th>
                      <th className="text-right py-md px-lg font-semibold text-text">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr
                        key={user.id}
                        className="border-b border-border hover:bg-bg-secondary transition-colors"
                      >
                        <td className="py-md px-lg">
                          <p className="font-medium text-text">
                            {user.full_name}
                          </p>
                        </td>
                        <td className="py-md px-lg">
                          <a
                            href={`mailto:${user.email}`}
                            className="text-primary hover:underline text-sm flex items-center gap-md"
                          >
                            <Mail className="w-4 h-4" />
                            {user.email}
                          </a>
                        </td>
                        <td className="py-md px-lg">
                          <select
                            value={user.role}
                            onChange={(e) =>
                              handleRoleChange(user.id, e.target.value)
                            }
                            className="px-md py-sm border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          >
                            <option value="super_admin">Super Admin</option>
                            <option value="staff">Staff</option>
                            <option value="ministry_leader">
                              Ministry Leader
                            </option>
                            <option value="member">Member</option>
                            <option value="guest">Guest</option>
                          </select>
                        </td>
                        <td className="py-md px-lg">
                          {user.is_active ? (
                            <span className="inline-flex items-center gap-sm px-md py-sm bg-green-100 text-success rounded-full text-xs font-medium">
                              <UserCheck className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-block px-md py-sm bg-red-100 text-error rounded-full text-xs font-medium">
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="py-md px-lg text-sm text-text-secondary">
                          {new Date(user.created_at).toLocaleDateString(
                            'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                            }
                          )}
                        </td>
                        <td className="py-md px-lg text-right">
                          {user.is_active ? (
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeactivateUser(user.id)}
                            >
                              Deactivate
                            </Button>
                          ) : (
                            <span className="text-xs text-text-secondary">
                              Deactivated
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Statistics */}
        <div className="grid md:grid-cols-4 gap-2xl mt-2xl">
          <Card>
            <CardContent className="pt-xl">
              <p className="text-sm text-text-secondary mb-md">Super Admins</p>
              <p className="text-3xl font-bold text-primary">
                {users.filter((u) => u.role === 'super_admin').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-xl">
              <p className="text-sm text-text-secondary mb-md">Staff</p>
              <p className="text-3xl font-bold text-secondary">
                {users.filter((u) => u.role === 'staff').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-xl">
              <p className="text-sm text-text-secondary mb-md">Members</p>
              <p className="text-3xl font-bold text-accent">
                {users.filter((u) => u.role === 'member').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-xl">
              <p className="text-sm text-text-secondary mb-md">Active Users</p>
              <p className="text-3xl font-bold text-success">
                {users.filter((u) => u.is_active).length}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
