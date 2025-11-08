/* import { create } from 'zustand'
import { db } from '../db/indexedDB'
import type { Group, Student, LateArrival } from '../types'
import { v4 as uuidv4 } from 'uuid'

interface SchoolState {
  groups: Group[]
  students: Student[]
  lateArrivals: LateArrival[]
  loadData: () => Promise<void>
  addGroup: (name: string) => Promise<void>
  deleteGroup: (id: string) => Promise<void>
  addStudent: (name: string, groupId: string) => Promise<void>
  deleteStudent: (id: string) => Promise<void>
  addLateArrival: (studentId: string, date: string) => Promise<void>
}

export const useSchoolStore = create<SchoolState>((set) => ({
  groups: [],
  students: [],
  lateArrivals: [],

  loadData: async () => {
    const groups = await db.groups.toArray()
    const students = await db.students.toArray()
    const lateArrivals = await db.lateArrivals.toArray()
    set({ groups, students, lateArrivals })
  },

  addGroup: async (name) => {
    const group = { id: uuidv4(), name }
    await db.groups.add(group)
    set((state) => ({ groups: [...state.groups, group] }))
  },

  deleteGroup: async (id) => {
    await db.groups.delete(id)
    set((state) => ({
      groups: state.groups.filter(g => g.id !== id),
      students: state.students.filter(s => s.groupId !== id)
    }))
  },

  addStudent: async (name, groupId) => {
    const student = { id: uuidv4(), name, groupId }
    await db.students.add(student)
    set((state) => ({ students: [...state.students, student] }))
  },

  deleteStudent: async (id) => {
    await db.students.delete(id)
    set((state) => ({
      students: state.students.filter(s => s.id !== id),
      lateArrivals: state.lateArrivals.filter(l => l.studentId !== id)
    }))
  },

  addLateArrival: async (studentId: string, date: string) => {
    const arrival = { id: uuidv4(), studentId, date: date ?? new Date().toISOString() }
    await db.lateArrivals.add(arrival)
    set((state) => ({ lateArrivals: [...state.lateArrivals, arrival] }))
  },
}))
 */

import { create } from 'zustand'
import { supabase } from '../lib/supabase'
import type { Database } from '../lib/supabase'

type Tables = Database['public']['Tables']
type User = Tables['users']['Row']
type Group = Tables['groups']['Row']
type LateArrival = Tables['late_arrivals']['Row']

interface SchoolState {
  // Estado
  currentUser: User | null
  users: User[]
  groups: Group[]
  lateArrivals: LateArrival[]
  isLoading: boolean
  
  // Acciones de autenticación
  signIn: (email: string, password: string) => Promise<{ error?: string }>
  signUp: (email: string, password: string, fullName: string, role: User['role']) => Promise<{ error?: string }>
  signOut: () => Promise<void>
  getCurrentUser: () => Promise<void>
  
  // Acciones de datos
  loadGroups: () => Promise<void>
  loadUsers: () => Promise<void>
  loadLateArrivals: () => Promise<void>
  
  // CRUD Grupos
  createGroup: (name: string, teacherId?: string) => Promise<{ error?: string }>
  updateGroup: (id: string, updates: Partial<Group>) => Promise<{ error?: string }>
  deleteGroup: (id: string) => Promise<{ error?: string }>
  
  // CRUD Usuarios
  createUser: (userData: Omit<User, 'id' | 'created_at' | 'updated_at'>) => Promise<{ error?: string }>
  updateUser: (id: string, updates: Partial<User>) => Promise<{ error?: string }>
  deleteUser: (id: string) => Promise<{ error?: string }>
  
  // CRUD Llegadas tarde
  createLateArrival: (data: Omit<LateArrival, 'id' | 'created_at'>) => Promise<{ error?: string }>
  updateLateArrival: (id: string, updates: Partial<LateArrival>) => Promise<{ error?: string }>
  deleteLateArrival: (id: string) => Promise<{ error?: string }>
}

export const useSchoolStore = create<SchoolState>((set, get) => ({
  currentUser: null,
  users: [],
  groups: [],
  lateArrivals: [],
  isLoading: false,

  // Autenticación
  signIn: async (email, password) => {
    set({ isLoading: true })
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      
      if (data.user) {
        await get().getCurrentUser()
      }
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al iniciar sesión' }
    } finally {
      set({ isLoading: false })
    }
  },

  signUp: async (email, password, fullName, role) => {
    set({ isLoading: true })
    try {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) throw error
      console.log("🚀 ~ data:", data)
      console.log("🚀 ~ signUp ~ error:", error)
      
      if (data.user) {
        // Crear perfil de usuario
        const { error: profileError } = await supabase
          .from('users')
          .insert({
            id: data.user.id,
            email,
            full_name: fullName,
            role,
          })
        
        if (profileError) throw profileError
        await get().getCurrentUser()
      }
      return {}
    } catch (error) {
      console.log("🚀 ~ error:", error)
      return { error: error instanceof Error ? error.message : 'Error al registrarse' }
    } finally {
      set({ isLoading: false })
    }
  },

  signOut: async () => {
    await supabase.auth.signOut()
    set({ currentUser: null, users: [], groups: [], lateArrivals: [] })
  },

  getCurrentUser: async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: profile } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single()
        
        if (profile) {
          set({ currentUser: profile })
          await get().loadGroups()
          await get().loadUsers()
          await get().loadLateArrivals()
        }
      }
    } catch (error) {
      console.error('Error getting current user:', error)
    }
  },

  // Cargar datos
  loadGroups: async () => {
    try {
      const { data, error } = await supabase
        .from('groups')
        .select('*')
        .order('name')
      
      if (error) throw error
      set({ groups: data || [] })
    } catch (error) {
      console.error('Error loading groups:', error)
    }
  },

  loadUsers: async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('full_name')
      
      if (error) throw error
      set({ users: data || [] })
    } catch (error) {
      console.error('Error loading users:', error)
    }
  },

  loadLateArrivals: async () => {
    try {
      const { data, error } = await supabase
        .from('late_arrivals')
        .select(`
          *,
          student:users!late_arrivals_student_id_fkey(full_name, role),
          group:groups!late_arrivals_group_id_fkey(name),
          recorded_by_user:users!late_arrivals_recorded_by_fkey(full_name)
        `)
        .order('arrival_date', { ascending: false })
      
      if (error) throw error
      set({ lateArrivals: data || [] })
    } catch (error) {
      console.error('Error loading late arrivals:', error)
    }
  },

  // CRUD Grupos
  createGroup: async (name) => {
    try {
      const { error } = await supabase
        .from('groups')
        .insert({ name })
      
      if (error) throw error
      await get().loadGroups()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al crear grupo' }
    }
  },

  updateGroup: async (id, updates) => {
    try {
      const { error } = await supabase
        .from('groups')
        .update(updates)
        .eq('id', id)
      
      if (error) throw error
      await get().loadGroups()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al actualizar grupo' }
    }
  },

  deleteGroup: async (id) => {
    try {
      const { error } = await supabase
        .from('groups')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await get().loadGroups()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al eliminar grupo' }
    }
  },

  // CRUD Usuarios
  createUser: async (userData) => {
    try {
      const { error } = await supabase
        .from('users')
        .insert(userData)
      
      if (error) throw error
      await get().loadUsers()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al crear usuario' }
    }
  },

  updateUser: async (id, updates) => {
    try {
      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', id)
      
      if (error) throw error
      await get().loadUsers()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al actualizar usuario' }
    }
  },

  deleteUser: async (id) => {
    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await get().loadUsers()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al eliminar usuario' }
    }
  },

  // CRUD Llegadas tarde
  createLateArrival: async (data) => {
    try {
      const { error } = await supabase
        .from('late_arrivals')
        .insert(data)
      
      if (error) throw error
      await get().loadLateArrivals()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al crear registro' }
    }
  },

  updateLateArrival: async (id, updates) => {
    try {
      const { error } = await supabase
        .from('late_arrivals')
        .update(updates)
        .eq('id', id)
      
      if (error) throw error
      await get().loadLateArrivals()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al actualizar registro' }
    }
  },

  deleteLateArrival: async (id) => {
    try {
      const { error } = await supabase
        .from('late_arrivals')
        .delete()
        .eq('id', id)
      
      if (error) throw error
      await get().loadLateArrivals()
      return {}
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'Error al eliminar registro' }
    }
  },
}))