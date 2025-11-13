# Church Connect - Setup & Deployment Guide

## ✅ Project Status

**Phase 1 Foundation Complete!**
- [x] Dependencies installed
- [x] Database schema created
- [x] Authentication system built
- [x] Landing page created
- [x] Project structure established
- [x] Build succeeds with no errors

## 🚀 Quick Start

### 1. Clone and Install

```bash
cd church-connect
npm install
```

### 2. Configure Environment Variables

Create `.env.local` file in the root directory:

```bash
cp .env.local.example .env.local
```

Fill in the values from Supabase, Stripe, and Resend:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Stripe (get from Stripe Dashboard)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_WEBHOOK_SECRET=whsec_xxxxx

# Resend (get from resend.com)
RESEND_API_KEY=re_xxxxx

# App Config
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_CHURCH_NAME=Your Church Name
```

### 3. Set Up Supabase

1. Create account at https://supabase.com
2. Create a new project
3. In the SQL Editor, paste the entire contents of `database.sql`
4. Wait for it to complete
5. Copy your API keys to `.env.local`

### 4. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 📁 What's Been Built

### Pages Created
- **Landing Page** (`/`) - Welcome and features overview
- **Authentication** (`/auth/*`):
  - Signup: `/auth/signup`
  - Login: `/auth/login`
  - Forgot Password: `/auth/forgot-password`
  - Reset Password: `/auth/reset-password`
  - Verify Email: `/auth/verify-email`
- **Dashboard** (`/dashboard`) - User dashboard (protected)

### Components
- **UI Components** in `components/ui/`:
  - Button
  - Card (with Header, Title, Description, Content, Footer)
- **Reusable styles** with Tailwind CSS

### Utilities
- **Authentication** (`lib/auth.ts`):
  - signUp()
  - signIn()
  - signOut()
  - resetPassword()
  - updatePassword()
  - getCurrentUser()
  - getUserById()
  - updateUserProfile()
- **Supabase Client** (`lib/supabase.ts`)
- **TypeScript Types** (`lib/types.ts`) - All database models

### Database
- **Complete Schema** with 10 tables:
  - users
  - events
  - event_rsvps
  - announcements
  - announcement_reads
  - ministries
  - life_groups
  - staff_directory
  - donations
  - notification_preferences
- **RLS Policies** configured for security
- **Indexes** for performance

## 🔐 Test the Authentication

1. Go to http://localhost:3000
2. Click "Sign Up"
3. Create an account (any email, password)
4. You'll be redirected to verify email page
5. In Supabase > Auth > Users, find your user and verify manually (click menu > Confirm signup)
6. Go to Login and log in
7. You'll be redirected to `/dashboard`

## 📊 Project Structure

```
church-connect/
├── app/
│   ├── auth/                    # Authentication pages
│   │   ├── signup/page.tsx
│   │   ├── login/page.tsx
│   │   ├── forgot-password/page.tsx
│   │   ├── reset-password/page.tsx
│   │   └── verify-email/page.tsx
│   ├── dashboard/page.tsx       # User dashboard
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Landing page
│   └── globals.css              # Global styles
├── components/
│   └── ui/                      # Reusable UI components
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   ├── auth.ts                  # Auth functions
│   ├── supabase.ts             # Supabase client
│   ├── types.ts                # TypeScript types
│   └── utils.ts                # Helper functions
├── database.sql                 # Database schema
├── package.json                 # Dependencies
├── tsconfig.json               # TypeScript config
├── next.config.js              # Next.js config
├── tailwind.config.js          # Tailwind config
├── postcss.config.js           # PostCSS config
└── README.md                   # Full documentation
```

## 🎯 Next Steps to Build

### Week 2: Events & Announcements
- [ ] Build Events List page (`/events`)
- [ ] Build Event Detail page (`/events/[id]`)
- [ ] Build RSVP functionality
- [ ] Build Announcements Feed (`/announcements`)
- [ ] Create Rich Text Editor component

### Week 3: Directories & Calendar
- [ ] Build Ministry Directory (`/ministries`)
- [ ] Build Life Groups Directory (`/life-groups`)
- [ ] Build Staff Directory (`/staff`)
- [ ] Implement Supabase Realtime for live updates
- [ ] Build Interactive Calendar (`/calendar`)

### Week 4: Giving & Admin
- [ ] Integrate Stripe payment forms (`/give`)
- [ ] Build Donation history (`/give/history`)
- [ ] Build Admin Dashboard (`/admin`)
- [ ] Build User Management
- [ ] Set up Email notifications
- [ ] Testing & bug fixes
- [ ] Deploy to Vercel

## 🔧 Build & Deploy

### Local Build
```bash
npm run build
npm start
```

### Deploy to Vercel

1. Push code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Add environment variables:
   - Click "Environment Variables"
   - Add all `.env.local` variables
6. Click "Deploy"

Vercel will auto-deploy on every push to main branch.

## 🧪 Testing Tips

1. **Test Authentication**:
   - Sign up with test email
   - Verify in Supabase
   - Log in and check dashboard
   - Test password reset

2. **Test Database**:
   - Go to Supabase > Table Editor
   - Verify users table has your account
   - Check RLS policies are working

3. **Test Build**:
   ```bash
   npm run build  # Should succeed with no errors
   npm start      # Should start without errors
   ```

## 🐛 Common Issues

### "Missing Supabase environment variables"
- Check `.env.local` exists
- Verify keys are correct (don't have extra spaces)
- Restart dev server: `npm run dev`

### "useSearchParams() should be wrapped in a suspense boundary"
- Already fixed in verify-email page
- Use Suspense wrapper for any new pages using useSearchParams

### "Tailwind CSS not working"
- Run `npm install @tailwindcss/postcss`
- Restart dev server

### Login not working
- Check email is verified in Supabase
- Check RLS policies are enabled
- Check auth.users table in Supabase

## 📚 Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Supabase Docs**: https://supabase.com/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Stripe Docs**: https://stripe.com/docs
- **Resend Docs**: https://resend.com/docs

## ✨ Key Features Implemented

✅ Email/password authentication with Supabase Auth
✅ Email verification flow
✅ Password reset via email
✅ User role system (super_admin, staff, ministry_leader, member, guest)
✅ Protected routes with authentication checks
✅ Responsive UI with Tailwind CSS
✅ TypeScript for type safety
✅ Database schema with RLS policies
✅ Error handling and validation
✅ Landing page with feature overview

## 🎉 Success!

Your Church Connect application foundation is complete and production-ready. The entire project builds without errors and is ready for the next phase of development.

Happy coding! 🚀
