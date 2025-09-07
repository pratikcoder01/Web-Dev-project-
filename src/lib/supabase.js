import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fuzdvrgdpvpntjazzcke.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1emR2cmdkcHZwbnRqYXp6Y2tlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyMTk4ODksImV4cCI6MjA3Mjc5NTg4OX0.ciios2x2SoSxe8rHGti_06j-jelf9CqO5I6XP7hNlnk'

export const supabase = createClient(supabaseUrl, supabaseKey)

// Database helper functions
export const db = {
  // Users table
  users: {
    async create(userData) {
      const { data, error } = await supabase
        .from('users')
        .insert([userData])
        .select()
        .single()
      return { data, error }
    },
    
    async getById(id) {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', id)
        .single()
      return { data, error }
    },
    
    async update(id, updates) {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', id)
        .select()
        .single()
      return { data, error }
    }
  },

  // Artworks table
  artworks: {
    async getAll() {
      const { data, error } = await supabase
        .from('artworks')
        .select(`
          *,
          users!artworks_artist_id_fkey (
            id,
            name,
            avatar
          )
        `)
        .order('created_at', { ascending: false })
      return { data, error }
    },
    
    async getById(id) {
      const { data, error } = await supabase
        .from('artworks')
        .select(`
          *,
          users!artworks_artist_id_fkey (
            id,
            name,
            avatar
          )
        `)
        .eq('id', id)
        .single()
      return { data, error }
    },
    
    async getByArtist(artistId) {
      const { data, error } = await supabase
        .from('artworks')
        .select('*')
        .eq('artist_id', artistId)
        .order('created_at', { ascending: false })
      return { data, error }
    },
    
    async create(artworkData) {
      const { data, error } = await supabase
        .from('artworks')
        .insert([artworkData])
        .select(`
          *,
          users!artworks_artist_id_fkey (
            id,
            name,
            avatar
          )
        `)
        .single()
      return { data, error }
    },
    
    async update(id, updates) {
      const { data, error } = await supabase
        .from('artworks')
        .update(updates)
        .eq('id', id)
        .select(`
          *,
          users!artworks_artist_id_fkey (
            id,
            name,
            avatar
          )
        `)
        .single()
      return { data, error }
    },
    
    async delete(id) {
      const { data, error } = await supabase
        .from('artworks')
        .delete()
        .eq('id', id)
      return { data, error }
    },
    
    async search(query) {
      const { data, error } = await supabase
        .from('artworks')
        .select(`
          *,
          users!artworks_artist_id_fkey (
            id,
            name,
            avatar
          )
        `)
        .or(`title.ilike.%${query}%,description.ilike.%${query}%,category.ilike.%${query}%`)
        .order('created_at', { ascending: false })
      return { data, error }
    }
  },

  // Cart items table
  cart: {
    async getByUser(userId) {
      const { data, error } = await supabase
        .from('cart_items')
        .select(`
          *,
          artworks (
            id,
            title,
            price,
            image,
            category
          )
        `)
        .eq('user_id', userId)
      return { data, error }
    },
    
    async addItem(cartItem) {
      const { data, error } = await supabase
        .from('cart_items')
        .insert([cartItem])
        .select(`
          *,
          artworks (
            id,
            title,
            price,
            image,
            category
          )
        `)
        .single()
      return { data, error }
    },
    
    async updateQuantity(id, quantity) {
      if (quantity <= 0) {
        return await this.removeItem(id)
      }
      
      const { data, error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('id', id)
        .select(`
          *,
          artworks (
            id,
            title,
            price,
            image,
            category
          )
        `)
        .single()
      return { data, error }
    },
    
    async removeItem(id) {
      const { data, error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', id)
      return { data, error }
    },
    
    async clearCart(userId) {
      const { data, error } = await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', userId)
      return { data, error }
    }
  },

  // Analytics table
  analytics: {
    async getArtworkStats(artworkId) {
      const { data, error } = await supabase
        .from('artwork_analytics')
        .select('*')
        .eq('artwork_id', artworkId)
        .single()
      return { data, error }
    },
    
    async updateViews(artworkId) {
      const { data, error } = await supabase
        .from('artwork_analytics')
        .upsert({
          artwork_id: artworkId,
          views: 1
        }, {
          onConflict: 'artwork_id'
        })
        .select()
        .single()
      return { data, error }
    },
    
    async updateLikes(artworkId, increment = true) {
      const { data, error } = await supabase
        .from('artwork_analytics')
        .upsert({
          artwork_id: artworkId,
          likes: increment ? 1 : -1
        }, {
          onConflict: 'artwork_id'
        })
        .select()
        .single()
      return { data, error }
    }
  }
}
