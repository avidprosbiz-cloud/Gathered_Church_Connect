# Church Connect - Phase 2 & 3 Development Roadmap

## 📋 Overview

This document outlines the strategic roadmap for building out Church Connect from MVP (Phase 1) through advanced features (Phases 2 & 3). The plan is designed to ship features iteratively while maintaining code quality and user feedback integration.

---

# PHASE 2: Core Features (Estimated 4 Weeks)

Build critical church-specific features that drive engagement and community.

## Priority Order (by impact & dependencies)

### Week 1: Supabase Realtime + Basic Events
**Why first:** Foundation for all real-time features; events are high-value

1. **Implement Supabase Realtime subscriptions** (~1-2 days)
   - Create `useRealtimeEvents.ts` hook
   - Create `useRealtimeAnnouncements.ts` hook
   - Create `useRealtimeRSVPs.ts` hook
   - Test instant updates across browsers

2. **Build Events System** (~2-3 days)
   - `/app/events/page.tsx` - Events list with real-time updates
   - `/app/events/[id]/page.tsx` - Event detail with RSVP
   - `/app/admin/events/new/page.tsx` - Create event form
   - `EventCard.tsx` component with animations
   - `RSVPButton.tsx` with status changes
   - Real-time RSVP count updates

3. **Build Announcements Feed** (~1-2 days)
   - `/app/announcements/page.tsx` - Feed with real-time updates
   - `AnnouncementCard.tsx` - Beautiful display
   - Real-time message delivery
   - Infinite scroll or pagination

**Database Additions:** None (already in schema)

**Acceptance Criteria:**
- [ ] Events list shows all events with real-time updates
- [ ] RSVP count increments instantly when others RSVP
- [ ] New announcements appear immediately
- [ ] Admin can create events
- [ ] Users can RSVP to events

---

### Week 2: Push Notifications + Prayer Requests
**Why:** Engagement driver + community feature

1. **Set up Firebase Cloud Messaging** (~1 day)
   - Create Firebase project
   - Get FCM credentials
   - Add to `.env.local`
   - Create `push-server.ts` and `push-client.ts`

2. **Implement Push Notifications** (~1.5 days)
   - `/app/api/notifications/subscribe/route.ts` - Save subscription
   - `/app/api/notifications/send/route.ts` - Send notification
   - Service worker (`/public/sw.js`)
   - Permission prompt on app load
   - Handle notification clicks

3. **Build Prayer Request System** (~1.5 days)
   - `/app/prayer-requests/page.tsx` - List with filters
   - `/app/prayer-requests/new/page.tsx` - Submit form
   - `/app/prayer-requests/[id]/page.tsx` - Detail view
   - `PrayButton.tsx` - "I'm Praying" counter
   - Privacy controls (public/private/staff-only)
   - Category filtering

**Database Additions:**
```sql
CREATE TABLE push_subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  endpoint TEXT NOT NULL,
  p256dh TEXT NOT NULL,
  auth TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, endpoint)
);
```

**Acceptance Criteria:**
- [ ] User grants push permission on first visit
- [ ] User receives push for new event
- [ ] User can submit prayer request
- [ ] Privacy levels work correctly
- [ ] "I'm Praying" counter increments in real-time

---

### Week 3: SMS Notifications + Enhanced Directories
**Why:** SMS reaches users who don't check app; directories are key features

1. **Integrate Twilio SMS** (~1 day)
   - Create Twilio account & get credentials
   - Add to `.env.local`
   - Create `lib/twilio/sms.ts`
   - `/app/api/sms/send/route.ts`
   - `/app/api/sms/webhook/route.ts` - Handle opt-outs

2. **Build Directory Detail Pages** (~2 days)
   - `/app/ministries/[id]/page.tsx`
   - `/app/life-groups/[id]/page.tsx`
   - `/app/staff/[id]/page.tsx`
   - `ContactForm.tsx` - Email leaders
   - `MemberRoster.tsx` - Show members
   - `PhotoGallery.tsx` - Image lightbox

3. **Add SMS Preferences UI** (~0.5 days)
   - Opt-in/out in settings
   - Rate limiting UI
   - Preferences page

**Database Additions:**
```sql
CREATE TABLE sms_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id),
  phone_number VARCHAR(20) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50),
  twilio_sid VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE ministry_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  ministry_id UUID REFERENCES public.ministries(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  role VARCHAR(50) DEFAULT 'member',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(ministry_id, user_id)
);

CREATE TABLE life_group_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  life_group_id UUID REFERENCES public.life_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  status VARCHAR(50) DEFAULT 'active',
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(life_group_id, user_id)
);

CREATE TABLE life_group_join_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  life_group_id UUID REFERENCES public.life_groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  message TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Acceptance Criteria:**
- [ ] User can opt-in to SMS
- [ ] SMS sent for urgent announcements
- [ ] Directory detail pages display all information
- [ ] Contact forms send emails
- [ ] Photo galleries display
- [ ] Join requests work

---

### Week 4: Admin Dashboard + Testing
**Why:** Complete Phase 1 + stabilize

1. **Build Admin Dashboard** (~1.5 days)
   - `/app/admin/page.tsx` - Statistics overview
   - User management table
   - Quick action buttons
   - Recent activity feed
   - Charts for donations, RSVPs, prayer requests

2. **Testing & Bug Fixes** (~1.5 days)
   - Test all features across browsers
   - Performance optimization
   - Bug fixes
   - Security review

**Acceptance Criteria:**
- [ ] Dashboard shows all stats correctly
- [ ] User role filtering works
- [ ] All major features tested
- [ ] No console errors
- [ ] Mobile responsive

---

## Phase 2 Deployment Checklist

```env
# Firebase
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=

# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# Supabase Realtime (enable in dashboard)
- events
- announcements
- event_rsvps
- prayer_requests
```

---

# PHASE 3: Advanced Features (Estimated 4 Weeks)

Add automation, content management, and advanced engagement tools.

## Priority Order (by impact & complexity)

### Week 9: Claude API + Newsletter Parsing
**Why:** High automation value; reduces admin workload

1. **Set up Anthropic Claude API** (~0.5 days)
   - Get API key
   - Add to `.env.local`
   - Create `lib/claude/newsletter-parser.ts`

2. **Build Newsletter Upload System** (~1.5 days)
   - `/app/admin/newsletter/page.tsx` - Upload interface
   - `/app/api/newsletter/upload/route.ts` - File handling
   - PDF/Word/Google Doc text extraction
   - File validation and storage

3. **Implement AI Parsing** (~1.5 days)
   - `/app/api/newsletter/parse/route.ts` - Claude integration
   - Parse events, announcements, ministry updates
   - Handle "NEEDS_REVIEW" fields
   - Store parsed items for review

**Database Additions:**
```sql
CREATE TABLE newsletter_imports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  uploaded_by UUID REFERENCES public.users(id),
  file_name VARCHAR(255),
  status VARCHAR(50) DEFAULT 'parsed',
  parsed_content JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Acceptance Criteria:**
- [ ] Admin can upload PDF/Word/Google Doc
- [ ] Text extracted correctly
- [ ] Claude parses content with >80% accuracy
- [ ] Events have correct dates/times
- [ ] Announcements categorized correctly

---

### Week 10: Newsletter Review UI + Volunteer Management
**Why:** Complete newsletter system; volunteer management is high-need

1. **Build Admin Review Queue** (~1.5 days)
   - `/app/admin/newsletter/review/page.tsx`
   - Three-column layout (Events, Announcements, Updates)
   - Edit, approve, reject buttons
   - Preview of final content
   - Confidence scores

2. **Build Volunteer Management** (~1.5 days)
   - `/app/volunteers/page.tsx` - Opportunity list
   - `/app/volunteers/[id]/page.tsx` - Opportunity detail
   - `/app/admin/volunteers/page.tsx` - Admin management
   - `ShiftSignupForm.tsx` - Sign up for shifts
   - `CheckInButton.tsx` - QR code check-in

**Database Additions:**
```sql
-- Volunteer tables already defined in Phase 1 schema
```

**Acceptance Criteria:**
- [ ] Admin can review parsed content
- [ ] Admin can edit fields before approval
- [ ] Approved items publish correctly
- [ ] User can sign up for volunteer opportunities
- [ ] Check-in system works
- [ ] Reminder emails sent on schedule

---

### Week 11: Sermon Library + Member Profiles
**Why:** Content library + community engagement

1. **Build Sermon Library** (~1.5 days)
   - `/app/sermons/page.tsx` - Library list
   - `/app/sermons/[id]/page.tsx` - Player page
   - `/app/admin/sermons/page.tsx` - Upload interface
   - `SermonPlayer.tsx` - Audio/video player
   - Search and filtering

2. **Build Extended Member Profiles** (~1.5 days)
   - `/app/profile/edit/page.tsx` - Edit profile
   - `/app/members/[id]/page.tsx` - View profile
   - `/app/connect/page.tsx` - Find connections
   - Spiritual gifts, interests, skills
   - Privacy controls

**Database Additions:**
```sql
ALTER TABLE public.users ADD COLUMN birthday DATE;
ALTER TABLE public.users ADD COLUMN testimony TEXT;
ALTER TABLE public.users ADD COLUMN baptism_date DATE;
ALTER TABLE public.users ADD COLUMN spiritual_gifts TEXT[];
ALTER TABLE public.users ADD COLUMN interests TEXT[];
ALTER TABLE public.users ADD COLUMN skills TEXT[];

CREATE TABLE profile_visibility (
  user_id UUID PRIMARY KEY REFERENCES public.users(id) ON DELETE CASCADE,
  show_email BOOLEAN DEFAULT false,
  show_phone BOOLEAN DEFAULT false,
  show_birthday BOOLEAN DEFAULT true,
  show_spiritual_gifts BOOLEAN DEFAULT true,
  show_interests BOOLEAN DEFAULT true,
  show_testimony BOOLEAN DEFAULT false
);
```

**Acceptance Criteria:**
- [ ] Admin can upload sermon with audio/video
- [ ] Sermon plays correctly
- [ ] User can search sermons
- [ ] User can bookmark sermons
- [ ] User can edit extended profile
- [ ] Privacy settings work correctly

---

### Week 12: Group Messaging + Resource Library
**Why:** Complete engagement toolset; polish & optimize

1. **Build Group Messaging** (~1.5 days)
   - `/app/messages/page.tsx` - Inbox
   - `/app/messages/[conversationId]/page.tsx` - Chat
   - Real-time messaging with Supabase
   - Group chat for life groups
   - File/image attachments

2. **Build Resource Library** (~1 day)
   - `/app/resources/page.tsx` - Library
   - `/app/admin/resources/page.tsx` - Upload interface
   - Search and category filtering
   - Download tracking
   - PDF thumbnails

3. **Testing, Optimization & Polish** (~1 day)
   - Full system testing
   - Performance optimization
   - Security review
   - Mobile testing
   - Bug fixes

**Database Additions:**
```sql
CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type VARCHAR(50) NOT NULL CHECK (type IN ('direct', 'group', 'ministry', 'life_group')),
  name VARCHAR(255),
  life_group_id UUID REFERENCES public.life_groups(id),
  ministry_id UUID REFERENCES public.ministries(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE conversation_participants (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_read_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(conversation_id, user_id)
);

CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  file_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE resources (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(50),
  file_size INT,
  thumbnail_url TEXT,
  uploaded_by UUID REFERENCES public.users(id),
  download_count INT DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Acceptance Criteria:**
- [ ] Group messages deliver in real-time
- [ ] File uploads work
- [ ] Resource library searchable
- [ ] Download tracking works
- [ ] All features tested
- [ ] No performance issues

---

## 🎯 Key Success Metrics

### Phase 2 Goals
- Push notification opt-in rate: >40%
- Prayer request submissions: 50+ in first month
- Event RSVPs: 10+ per event
- Directory engagement: 30% weekly active users

### Phase 3 Goals
- Newsletter parsing accuracy: >80%
- Volunteer sign-ups: 20+ per opportunity
- Sermon views: 100+ per week
- Messaging daily active users: >50%

---

## 📦 Deployment Strategy

### Environment Variables
```env
# Phase 2
FIREBASE_PROJECT_ID=
FIREBASE_PRIVATE_KEY=
FIREBASE_CLIENT_EMAIL=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# Phase 3
ANTHROPIC_API_KEY=
```

### Scheduled Jobs (Vercel Cron)
```json
{
  "crons": [
    {
      "path": "/api/cron/event-reminders",
      "schedule": "0 8 * * *"
    },
    {
      "path": "/api/cron/volunteer-reminders",
      "schedule": "0 7 * * *"
    },
    {
      "path": "/api/cron/digest-emails",
      "schedule": "0 8 * * *"
    },
    {
      "path": "/api/cron/prayer-notifications",
      "schedule": "0 12 * * *"
    }
  ]
}
```

### Supabase Realtime Tables
Enable in Supabase Dashboard:
- events
- announcements
- event_rsvps
- prayer_requests
- messages
- conversations

---

## 🚀 Quick Start for Each Phase

### To Start Phase 2 Development:

1. **Set up Firebase:**
   ```bash
   npm install firebase-admin
   # Get service account key from Firebase console
   ```

2. **Enable Supabase Realtime:**
   - Go to Supabase Dashboard > Realization
   - Enable for: events, announcements, event_rsvps

3. **Create database migrations:**
   - Run SQL for push_subscriptions, sms_logs, etc.

4. **Start with Week 1 tasks**

### To Start Phase 3 Development:

1. **Set up Claude API:**
   ```bash
   npm install @anthropic-ai/sdk
   # Get API key from console.anthropic.com
   ```

2. **Create database migrations:**
   - Run SQL for newsletter_imports, volunteer tables, etc.

3. **Start with Week 9 tasks**

---

## 💡 Best Practices

### Code Organization
- Keep features in domain-specific folders
- Separate server from client logic
- Use hooks for shared logic
- Create reusable components

### Testing Strategy
- Unit test utilities and hooks
- Integration test API routes
- E2E test user flows
- Manual testing on mobile

### Performance
- Lazy load components below fold
- Use Next.js Image component
- Implement pagination for lists
- Cache frequently accessed data
- Monitor Core Web Vitals

### Security
- Validate all user inputs
- Use RLS policies for database
- Sanitize HTML in rich text
- Rate limit API endpoints
- Secure file uploads

---

## 📞 Support & Questions

For questions about implementation:
1. Check Phase 1 code for patterns
2. Review design system for consistent styling
3. Use Supabase documentation for database queries
4. Use Claude API docs for AI features

---

**Next Step:** Begin Phase 1 remaining features (Events, Announcements, Donations, Admin Dashboard), then move to Phase 2!
