import React, { createContext, useContext, useState, useEffect } from 'react'
import { supabase, db } from '../lib/supabase'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (session?.user) {
        await loadUserProfile(session.user)
      }
      setIsLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.user) {
          await loadUserProfile(session.user)
        } else {
          setUser(null)
        }
        setIsLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const loadUserProfile = async (authUser) => {
    try {
      // Check if user profile exists
      const { data: profile, error } = await db.users.getById(authUser.id)
      
      if (error && error.code === 'PGRST116') {
        // User profile doesn't exist, create it
        const newProfile = {
          id: authUser.id,
          email: authUser.email,
          name: authUser.user_metadata?.name || authUser.email.split('@')[0],
          avatar: authUser.user_metadata?.avatar || `https://ui-avatars.com/api/?name=${authUser.user_metadata?.name || authUser.email.split('@')[0]}&background=6366f1&color=fff`,
          bio: authUser.user_metadata?.bio || ''
        }
        
        const { data: createdProfile, error: createError } = await db.users.create(newProfile)
        if (createError) {
          console.error('Error creating user profile:', createError)
          return
        }
        setUser(createdProfile)
      } else if (profile) {
        setUser(profile)
      }
    } catch (error) {
      console.error('Error loading user profile:', error)
    }
  }

  const signIn = async (email, password) => {
    try {
      // Handle demo user case
      if (email === 'demo@artgallery.com' && password === 'demo123') {
        // For demo user, we'll create a temporary session
        const demoUser = {
          id: '550e8400-e29b-41d4-a716-446655440000',
          email: 'demo@artgallery.com',
          name: 'Demo User',
          avatar: 'https://ui-avatars.com/api/?name=Demo+User&background=6366f1&color=fff',
          bio: 'Demo user for testing the application'
        }
        setUser(demoUser)
        return demoUser
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        throw error
      }

      if (data.user) {
        await loadUserProfile(data.user)
      }

      return data.user
    } catch (error) {
      console.error('Sign in error:', error)
      throw error
    }
  }

  const signUp = async (name, email, password) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            avatar: `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff`
          }
        }
      })

      if (error) {
        throw error
      }

      if (data.user) {
        // Create user profile
        const userProfile = {
          id: data.user.id,
          email: data.user.email,
          name,
          avatar: `https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff`,
          bio: ''
        }

        const { error: profileError } = await db.users.create(userProfile)
        if (profileError) {
          console.error('Error creating user profile:', profileError)
        }

        await loadUserProfile(data.user)
      }

      return data.user
    } catch (error) {
      console.error('Sign up error:', error)
      throw error
    }
  }

  const signOut = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) {
        throw error
      }
      setUser(null)
    } catch (error) {
      console.error('Sign out error:', error)
      throw error
    }
  }

  const updateProfile = async (updates) => {
    try {
      if (!user) throw new Error('No user logged in')

      const { data, error } = await db.users.update(user.id, updates)
      if (error) {
        throw error
      }

      setUser(data)
      return data
    } catch (error) {
      console.error('Update profile error:', error)
      throw error
    }
  }

  const value = {
    user,
    isLoading,
    signIn,
    signUp,
    signOut,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
