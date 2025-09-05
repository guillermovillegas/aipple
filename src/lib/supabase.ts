import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Regular client for user operations (respects RLS)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client for development/admin operations (bypasses RLS)
export const supabaseAdmin = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Video {
  id: string
  screencastify_video_id: string
  title: string
  description?: string
  duration?: number
  teacher_id: string
  subject?: string
  grade_level?: string
  created_at: string
  updated_at: string
}

export interface Student {
  id: string
  student_id: string
  name: string
  grade_level?: string
  learning_style?: string
  language_preference: string
  created_at: string
}

export interface LearningSession {
  id: string
  student_id: string
  video_id: string
  session_start: string
  session_end?: string
  completion_percentage: number
  engagement_score?: number
  created_at: string
}

export interface AIInsight {
  id: string
  session_id: string
  timestamp_offset: number
  insight_type: string
  content: string
  confidence_score: number
  created_at: string
}

export interface PersonalizedContent {
  id: string
  student_id: string
  video_id: string
  content_type: string
  title: string
  content: string
  difficulty_level: string
  estimated_time: number
  created_at: string
}

export interface LearningPath {
  id: string
  student_id: string
  video_id: string
  path_name: string
  current_step: number
  total_steps: number
  is_completed: boolean
  created_at: string
}

export interface AIAgent {
  id: string
  agent_name: string
  model_type: string
  purpose: string
  last_used?: string
  created_at: string
}
