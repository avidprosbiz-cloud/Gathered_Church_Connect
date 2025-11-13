'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signIn } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { session, error } = await signIn(email, password)

      if (error) {
        setError((error as any)?.message || 'Failed to sign in')
        return
      }

      if (session) {
        // Redirect to dashboard
        router.push('/dashboard')
      }
    } catch (err) {
      setError('An unexpected error occurred')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-secondary via-background to-bg-secondary px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-2xl animate-fade-in">
          <h1 className="text-4xl font-bold text-primary mb-lg">Church Connect</h1>
          <p className="text-text-secondary text-base">Welcome back</p>
        </div>

        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="text-2xl text-text">Log in to your account</CardTitle>
            <CardDescription>Enter your credentials below</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-lg p-md bg-red-50 border border-error rounded-lg text-error text-sm animate-slide-up">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Email */}
              <div className="space-y-3">
                <label htmlFor="email" className="block text-sm font-medium text-gray-900">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a67c52] focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 text-base"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="block text-sm font-medium text-gray-900">
                    Password
                  </label>
                  <Link href="/auth/forgot-password" className="text-sm text-[#a67c52] hover:underline font-medium">
                    Forgot?
                  </Link>
                </div>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a67c52] focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-500 text-base"
                  placeholder="••••••••"
                />
              </div>

              <Button type="submit" className="w-full justify-center gap-md" disabled={loading} size="lg">
                {loading ? 'Logging in...' : (
                  <>
                    Log In
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-2xl">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border-light"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-md bg-white text-text-secondary">Don't have an account?</span>
              </div>
            </div>

            {/* Signup Link */}
            <Link href="/auth/signup">
              <Button variant="ghost" className="w-full">
                Create an account
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
