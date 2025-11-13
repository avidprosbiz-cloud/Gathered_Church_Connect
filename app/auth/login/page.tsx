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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#f0ebe5] via-[#fafbf8] to-[#f0ebe5] px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-[#a67c52] mb-4">Church Connect</h1>
          <p className="text-gray-600 text-base">Welcome back</p>
        </div>

        <Card className="animate-slide-up shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-900">Log in to your account</CardTitle>
            <CardDescription className="text-gray-600">Enter your credentials below</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-lg text-red-700 text-sm animate-slide-up">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Email */}
              <div className="space-y-3">
                <label htmlFor="email" className="block text-base font-semibold text-gray-900">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-5 py-5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a67c52] focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 text-lg"
                  placeholder="you@example.com"
                />
              </div>

              {/* Password */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label htmlFor="password" className="block text-base font-semibold text-gray-900">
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
                  minLength={6}
                  className="w-full px-5 py-5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a67c52] focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 text-lg"
                  placeholder="••••••••"
                />
              </div>

              <Button type="submit" className="w-full justify-center gap-3 bg-[#a67c52] hover:bg-[#8b6941] shadow-md" disabled={loading} size="lg">
                {loading ? 'Logging in...' : (
                  <>
                    Log In
                    <ChevronRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-600">Don't have an account?</span>
              </div>
            </div>

            {/* Signup Link */}
            <Link href="/auth/signup">
              <Button variant="ghost" className="w-full text-[#a67c52] hover:bg-[#a67c52]/10">
                Create an account
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
