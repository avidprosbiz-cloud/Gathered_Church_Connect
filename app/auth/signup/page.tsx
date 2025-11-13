'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { signUp } from '@/lib/auth'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronRight, Mail, Lock, User } from 'lucide-react'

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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-bg-secondary via-background to-bg-secondary px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-2xl animate-fade-in">
          <h1 className="text-4xl font-bold text-primary mb-lg">Church Connect</h1>
          <p className="text-text-secondary text-base">Join your faith community</p>
        </div>

        <Card className="animate-slide-up">
          <CardHeader>
            <CardTitle className="text-2xl text-text">Create an account</CardTitle>
            <CardDescription>Enter your details below to get started</CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="mb-lg p-md bg-red-50 border border-error rounded-lg text-error text-sm animate-slide-up">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-lg">
              {/* Full Name */}
              <div className="space-y-md">
                <label htmlFor="fullName" className="block text-sm font-medium text-text">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-lg top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full pl-12 pr-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-md">
                <label htmlFor="email" className="block text-sm font-medium text-text">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-lg top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full pl-12 pr-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-md">
                <label htmlFor="password" className="block text-sm font-medium text-text">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-lg top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full pl-12 pr-lg py-md border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-200 text-text placeholder-text-secondary"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <Button type="submit" className="w-full justify-center gap-md" disabled={loading} size="lg">
                {loading ? 'Creating account...' : (
                  <>
                    Create Account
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
                <span className="px-md bg-white text-text-secondary">Already have an account?</span>
              </div>
            </div>

            {/* Login Link */}
            <Link href="/auth/login">
              <Button variant="ghost" className="w-full">
                Log in
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-text-secondary mt-2xl">
          By signing up, you agree to our{' '}
          <button className="text-primary hover:underline font-medium">Terms of Service</button>
        </p>
      </div>
    </div>
  )
}
