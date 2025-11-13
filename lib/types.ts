export type UserRole = 'super_admin' | 'staff' | 'ministry_leader' | 'member' | 'guest'

export interface User {
  id: string
  email: string
  phone?: string
  full_name: string
  profile_photo_url?: string
  role: UserRole
  created_at: string
  updated_at: string
  last_login?: string
  is_active: boolean
}

export interface Event {
  id: string
  title: string
  description?: string
  full_description?: string
  start_date: string
  end_date?: string
  location?: string
  category?: string
  status?: 'past' | 'current' | 'upcoming' | 'published'
  image_url?: string
  created_by?: string
  capacity?: number
  max_capacity?: number
  rsvp_enabled?: boolean
  rsvp_count?: number
  created_at: string
  updated_at: string
}

export interface EventRSVP {
  id: string
  event_id: string
  user_id: string
  status: 'going' | 'maybe' | 'not_going'
  guest_count: number
  created_at: string
}

export interface Announcement {
  id: string
  title: string
  content: string
  priority: 'urgent' | 'high' | 'general'
  category?: string
  image_url?: string
  is_pinned: boolean
  expires_at?: string
  created_by?: string
  created_at: string
  updated_at: string
}

export interface Ministry {
  id: string
  name: string
  description?: string
  leader_id?: string
  meeting_day?: string
  meeting_time?: string
  meeting_location?: string
  image_url?: string
  contact_email?: string
  contact_phone?: string
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface LifeGroup {
  id: string
  name: string
  description?: string
  leader_id?: string
  meeting_day?: string
  meeting_time?: string
  meeting_location?: string
  address?: string
  current_study?: string
  max_capacity?: number
  current_count: number
  is_full: boolean
  image_url?: string
  created_at: string
  updated_at: string
}

export interface StaffMember {
  id: string
  user_id: string
  title?: string
  department?: string
  bio?: string
  office_location?: string
  office_hours?: string
  areas_of_ministry?: string[]
  image_url?: string
  display_order: number
  created_at: string
  updated_at: string
}

export interface Donation {
  id: string
  user_id?: string
  stripe_payment_id?: string
  amount: number
  currency: string
  fund: string
  is_recurring: boolean
  recurring_frequency?: string
  stripe_subscription_id?: string
  payment_status: string
  donor_email: string
  donor_name: string
  created_at: string
  updated_at: string
}

export interface NotificationPreferences {
  id: string
  user_id: string
  email_enabled: boolean
  email_events: boolean
  email_announcements: boolean
  email_frequency: 'immediate' | 'daily' | 'weekly'
  created_at: string
  updated_at: string
}
