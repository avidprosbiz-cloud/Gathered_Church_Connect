# Church Connect MVP

A Progressive Web App for church management and community engagement built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features (Phase 1)

### Core Features
- **Authentication**: Email/password signup, login, email verification, password reset
- **Events System**: Browse events, RSVP, download calendar files
- **Announcements**: Stay updated with church announcements
- **Directories**: Ministry, life groups, and staff directories
- **Giving**: Secure donations via Stripe (one-time and recurring)
- **Admin Dashboard**: User management and statistics

## 🛠 Tech Stack

- **Frontend**: Next.js 16 with TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Custom components + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Email**: Resend
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

## 📋 Setup Instructions

### 1. Environment Setup

Copy the environment template:
```bash
cp .env.local.example .env.local
```

### 2. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com)
2. In the SQL Editor, paste the contents of `database.sql`
3. Copy your project credentials to `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_key
   ```

### 3. Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your test API keys
3. Add to `.env.local`:
   ```
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
   STRIPE_SECRET_KEY=sk_test_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   ```

### 4. Resend Setup (Email)

1. Create account at [resend.com](https://resend.com)
2. Add API key to `.env.local`:
   ```
   RESEND_API_KEY=re_...
   ```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
church-connect/
├── app/                    # Next.js app router
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Protected dashboard
│   ├── events/            # Events pages
│   ├── announcements/     # Announcements pages
│   ├── life-groups/       # Life groups pages
│   ├── ministries/        # Ministry pages
│   ├── give/              # Donation pages
│   ├── admin/             # Admin pages
│   └── layout.tsx         # Root layout
├── components/            # Reusable components
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilities & helpers
│   ├── types.ts          # TypeScript types
│   ├── auth.ts           # Auth utilities
│   ├── supabase.ts       # Supabase client
│   └── utils.ts          # Helper functions
└── database.sql          # Database schema
```

## 🔐 User Roles

- **Super Admin**: Full system access
- **Staff**: Manage events, announcements, donations
- **Ministry Leader**: Manage assigned ministry
- **Member**: RSVP, give, view content
- **Guest**: View-only access

## 📝 Database Schema

The database includes tables for:
- Users (with roles)
- Events & RSVP tracking
- Announcements & read status
- Ministries, Life Groups, Staff Directory
- Donations & Stripe integration
- Notification preferences

See `database.sql` for full schema details.

## 🚦 Pages

### Public Pages
- `/` - Landing page
- `/auth/login` - Log in
- `/auth/signup` - Sign up
- `/auth/forgot-password` - Password reset request
- `/auth/reset-password` - Reset password form
- `/auth/verify-email` - Email verification info

### Protected Pages (Auth required)
- `/dashboard` - User dashboard
- `/events` - Events list
- `/events/[id]` - Event detail
- `/announcements` - Announcements feed
- `/ministries` - Ministry directory
- `/life-groups` - Life groups directory
- `/staff` - Staff directory
- `/give` - Donation page
- `/profile` - User profile
- `/calendar` - Interactive calendar

### Admin Pages (Staff/Super Admin only)
- `/admin` - Dashboard
- `/admin/events` - Manage events
- `/admin/announcements` - Manage announcements
- `/admin/users` - Manage users
- `/admin/donations` - View donations

## 🎨 Design

Colors (follow this palette):
- Primary: Blue (#2563eb)
- Background: White (#ffffff)
- Surface: Off-white (#f9fafb)
- Text Primary: Dark gray (#111827)
- Text Secondary: Medium gray (#6b7280)
- Borders: Light gray (#e5e7eb)
- Error: Red (#dc2626)
- Success: Green (#16a34a)

## 🧪 Testing

Test accounts and scenarios:
1. Sign up as new member
2. Verify email in Supabase
3. Log in and view dashboard
4. Create/RSVP to events (admin)
5. Test donation flow (Stripe test mode)

## 📦 Build & Deploy

### Build
```bash
npm run build
```

### Deploy to Vercel
1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy (auto-deploys from main branch)

## 📚 Next Steps (Phase 2)

- Push notifications
- SMS notifications
- Prayer request system
- Advanced analytics
- Performance optimization

## 🤝 Contributing

Commit message format:
```
feat: Add feature description
fix: Fix bug description
docs: Update documentation
refactor: Refactor code description
```

## 📄 License

Private project - All rights reserved

## 📞 Support

For issues or questions, refer to the documentation or create an issue in GitHub.
