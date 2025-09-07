import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import { db } from '../lib/supabase'

const ArtContext = createContext()

export const useArt = () => {
  const context = useContext(ArtContext)
  if (!context) {
    throw new Error('useArt must be used within an ArtProvider')
  }
  return context
}

export const ArtProvider = ({ children }) => {
  const [artworks, setArtworks] = useState([])
  const [cart, setCart] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const { user } = useAuth()

  useEffect(() => {
    loadArtworks()
  }, [])

  useEffect(() => {
    if (user) {
      loadCart()
    } else {
      setCart([])
    }
  }, [user])

  const loadArtworks = async () => {
    try {
      setIsLoading(true)
      const { data, error } = await db.artworks.getAll()
      
      if (error) {
        throw error
      }

      // Transform data to match expected format
      const transformedArtworks = data.map(artwork => ({
        id: artwork.id,
        title: artwork.title,
        description: artwork.description,
        price: artwork.price,
        category: artwork.category,
        image: artwork.image_url,
        artist: artwork.users?.name || 'Unknown Artist',
        artist_id: artwork.artist_id,
        created_at: artwork.created_at,
        updated_at: artwork.updated_at
      }))

      setArtworks(transformedArtworks)
    } catch (error) {
      console.error('Error loading artworks:', error)
      setError('Failed to load artworks')
    } finally {
      setIsLoading(false)
    }
  }

  const loadCart = async () => {
    try {
      const { data, error } = await db.cart.getByUser(user.id)
      
      if (error) {
        throw error
      }

      // Transform cart data
      const transformedCart = data.map(item => ({
        id: item.artwork_id,
        title: item.artworks.title,
        price: item.artworks.price,
        image: item.artworks.image,
        category: item.artworks.category,
        quantity: item.quantity,
        cart_item_id: item.id
      }))

      setCart(transformedCart)
    } catch (error) {
      console.error('Error loading cart:', error)
    }
  }

  const addArtwork = async (artwork) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to upload artwork')
      }

      // For demo user, just add to local state without database
      if (user.id === '550e8400-e29b-41d4-a716-446655440000') {
        const newArtwork = {
          id: Date.now(),
          title: artwork.title,
          description: artwork.description,
          price: artwork.price,
          category: artwork.category,
          image: artwork.image,
          artist: user.name,
          artist_id: user.id,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
        setArtworks(prev => [newArtwork, ...prev])
        return newArtwork
      }

      const artworkData = {
        title: artwork.title,
        description: artwork.description,
        price: artwork.price,
        category: artwork.category,
        image_url: artwork.image,
        artist_id: user.id
      }

      const { data, error } = await db.artworks.create(artworkData)
      
      if (error) {
        throw error
      }

      // Transform and add to local state
      const newArtwork = {
        id: data.id,
        title: data.title,
        description: data.description,
        price: data.price,
        category: data.category,
        image: data.image_url,
        artist: user.name,
        artist_id: data.artist_id,
        created_at: data.created_at,
        updated_at: data.updated_at
      }

      setArtworks(prev => [newArtwork, ...prev])
      return newArtwork
    } catch (error) {
      console.error('Error adding artwork:', error)
      throw error
    }
  }

  const updateArtwork = async (id, updates) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to update artwork')
      }

      const { data, error } = await db.artworks.update(id, updates)
      
      if (error) {
        throw error
      }

      // Update local state
      setArtworks(prev => prev.map(artwork => 
        artwork.id === id 
          ? { ...artwork, ...updates }
          : artwork
      ))

      return data
    } catch (error) {
      console.error('Error updating artwork:', error)
      throw error
    }
  }

  const deleteArtwork = async (id) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to delete artwork')
      }

      const { error } = await db.artworks.delete(id)
      
      if (error) {
        throw error
      }

      // Remove from local state
      setArtworks(prev => prev.filter(artwork => artwork.id !== id))
    } catch (error) {
      console.error('Error deleting artwork:', error)
      throw error
    }
  }

  const addToCart = async (artwork) => {
    try {
      if (!user) {
        throw new Error('You must be logged in to add items to cart')
      }

      // For demo user, just add to local state
      if (user.id === '550e8400-e29b-41d4-a716-446655440000') {
        const existingItem = cart.find(item => item.id === artwork.id)
        
        if (existingItem) {
          setCart(prev => prev.map(item =>
            item.id === artwork.id 
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ))
        } else {
          const newCartItem = {
            id: artwork.id,
            title: artwork.title,
            price: artwork.price,
            image: artwork.image,
            category: artwork.category,
            quantity: 1,
            cart_item_id: Date.now()
          }
          setCart(prev => [...prev, newCartItem])
        }
        return
      }

      // Check if item already exists in cart
      const existingItem = cart.find(item => item.id === artwork.id)
      
      if (existingItem) {
        await updateCartQuantity(artwork.id, existingItem.quantity + 1)
      } else {
        const cartItem = {
          user_id: user.id,
          artwork_id: artwork.id,
          quantity: 1
        }

        const { data, error } = await db.cart.addItem(cartItem)
        
        if (error) {
          throw error
        }

        // Add to local state
        const newCartItem = {
          id: artwork.id,
          title: artwork.title,
          price: artwork.price,
          image: artwork.image,
          category: artwork.category,
          quantity: 1,
          cart_item_id: data.id
        }

        setCart(prev => [...prev, newCartItem])
      }
    } catch (error) {
      console.error('Error adding to cart:', error)
      throw error
    }
  }

  const removeFromCart = async (artworkId) => {
    try {
      if (!user) return

      // For demo user, just remove from local state
      if (user.id === '550e8400-e29b-41d4-a716-446655440000') {
        setCart(prev => prev.filter(item => item.id !== artworkId))
        return
      }

      const cartItem = cart.find(item => item.id === artworkId)
      if (!cartItem) return

      const { error } = await db.cart.removeItem(cartItem.cart_item_id)
      
      if (error) {
        throw error
      }

      setCart(prev => prev.filter(item => item.id !== artworkId))
    } catch (error) {
      console.error('Error removing from cart:', error)
      throw error
    }
  }

  const updateCartQuantity = async (artworkId, quantity) => {
    try {
      if (!user) return

      // For demo user, just update local state
      if (user.id === '550e8400-e29b-41d4-a716-446655440000') {
        if (quantity <= 0) {
          setCart(prev => prev.filter(item => item.id !== artworkId))
          return
        }
        setCart(prev => prev.map(item =>
          item.id === artworkId ? { ...item, quantity } : item
        ))
        return
      }

      const cartItem = cart.find(item => item.id === artworkId)
      if (!cartItem) return

      if (quantity <= 0) {
        await removeFromCart(artworkId)
        return
      }

      const { data, error } = await db.cart.updateQuantity(cartItem.cart_item_id, quantity)
      
      if (error) {
        throw error
      }

      setCart(prev => prev.map(item =>
        item.id === artworkId ? { ...item, quantity } : item
      ))
    } catch (error) {
      console.error('Error updating cart quantity:', error)
      throw error
    }
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const searchArtworks = async (query) => {
    try {
      const { data, error } = await db.artworks.search(query)
      
      if (error) {
        throw error
      }

      // Transform data
      const transformedArtworks = data.map(artwork => ({
        id: artwork.id,
        title: artwork.title,
        description: artwork.description,
        price: artwork.price,
        category: artwork.category,
        image: artwork.image_url,
        artist: artwork.users?.name || 'Unknown Artist',
        artist_id: artwork.artist_id,
        created_at: artwork.created_at,
        updated_at: artwork.updated_at
      }))

      return transformedArtworks
    } catch (error) {
      console.error('Error searching artworks:', error)
      throw error
    }
  }

  const getUserArtworks = async (userId) => {
    try {
      const { data, error } = await db.artworks.getByArtist(userId)
      
      if (error) {
        throw error
      }

      // Transform data
      const transformedArtworks = data.map(artwork => ({
        id: artwork.id,
        title: artwork.title,
        description: artwork.description,
        price: artwork.price,
        category: artwork.category,
        image: artwork.image_url,
        artist: user?.name || 'Current User',
        artist_id: artwork.artist_id,
        created_at: artwork.created_at,
        updated_at: artwork.updated_at
      }))

      return transformedArtworks
    } catch (error) {
      console.error('Error getting user artworks:', error)
      throw error
    }
  }

  const value = {
    artworks,
    cart,
    isLoading,
    error,
    addArtwork,
    updateArtwork,
    deleteArtwork,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    searchArtworks,
    getUserArtworks,
    loadArtworks
  }

  return (
    <ArtContext.Provider value={value}>
      {children}
    </ArtContext.Provider>
  )
}
