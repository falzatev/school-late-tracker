import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos de la base de datos
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'admin' | 'teacher' | 'student'
          group_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          full_name: string
          role: 'admin' | 'teacher' | 'student'
          group_id?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: 'admin' | 'teacher' | 'student'
          group_id?: string | null
          updated_at?: string
        }
      }
      groups: {
        Row: {
          id: string
          name: string
          /* teacher_id: string | null */
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          /* teacher_id?: string | null */
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          /* teacher_id?: string | null */
        }
      }
      late_arrivals: {
        Row: {
          id: string
          student_id: string
          group_id: string
          arrival_date: string
          arrival_time: string
          /* minutes_late: number */
          reason: string | null
          recorded_by: string
          created_at: string
        }
        Insert: {
          id?: string
          student_id: string
          group_id: string
          arrival_date: string
          arrival_time: string
          /* minutes_late: number */
          reason?: string | null
          recorded_by: string
          created_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          group_id?: string
          arrival_date?: string
          arrival_time?: string
          /* minutes_late?: number */
          reason?: string | null
          recorded_by?: string
        }
      }
    }
  }
}