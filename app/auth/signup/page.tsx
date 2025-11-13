'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signUp } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronRight } from 'lucide-react'

export default function SignUpPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { user, error } = await signUp(email, password, fullName)

      if (error) {
        setError((error as any)?.message || 'Failed to sign up')
        return
      }

      if (user) {
        router.push('/auth/verify-email?email=' + encodeURIComponent(email))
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
          <p className="text-gray-600 text-base">Join your faith community</p>
        </div>

        <Card className="animate-slide-up shadow-lg border-gray-200">
          <CardHeader>
            <CardTitle className="text-2xl text-gray-900">Create an account</CardTitle>
            <CardDescription className="text-gray-600">Enter your details below to get started</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-lg text-red-700 text-sm animate-slide-up">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Full Name */}
              <div className="space-y-3">
                <label htmlFor="fullName" className="block text-base font-semibold text-gray-900">
                  Full Name
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  className="w-full px-5 py-5 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a67c52] focus:border-transparent transition-all duration-200 text-gray-900 placeholder-gray-400 text-lg"
                  placeholder="John Doe"
                />
              </div>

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
                <label htmlFor="password" className="block text-base font-semibold text-gray-900">
                  Password
                </label>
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
                <p className="text-sm text-gray-600 mt-2">Password must be at least 6 characters</p>
              </div>

              <Button type="submit" className="w-full justify-center gap-3 bg-[#a67c52] hover:bg-[#8b6941] shadow-md" disabled={loading} size="lg">
                {loading ? 'Creating account...' : (
                  <>
                    Create Account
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
                <span className="px-4 bg-white text-gray-600">Already have an account?</span>
              </div>
            </div>

            {/* Login Link */}
            <Link href="/auth/login">
              <Button variant="ghost" className="w-full text-[#a67c52] hover:bg-[#a67c52]/10">
                Log in
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-gray-600 mt-8">
          By signing up, you agree to our{' '}
          <button className="text-[#a67c52] hover:underline font-medium">Terms of Service</button>
        </p>
      </div>
    </div>
  )
}
