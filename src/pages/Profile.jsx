import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useArt } from '../contexts/ArtContext'
import EditArtworkModal from '../components/EditArtworkModal'
import { 
  User, 
  Edit, 
  Trash2, 
  Eye, 
  DollarSign, 
  Calendar,
  Palette,
  BarChart3,
  Settings,
  Heart,
  ShoppingCart,
  Upload,
  TrendingUp,
  Download,
  Share2,
  MoreVertical,
  Filter,
  Search,
  Star,
  Award,
  Target,
  Zap,
  Activity,
  Globe,
  Lock,
  Unlock,
  Image as ImageIcon,
  Tag,
  Clock,
  Users,
  MessageCircle,
  ThumbsUp,
  Bookmark
} from 'lucide-react'

const Profile = () => {
  const { user, signOut } = useAuth()
  const { artworks, cart, updateArtwork, deleteArtwork } = useArt()
  const [activeTab, setActiveTab] = useState('overview')
  const [editingArtwork, setEditingArtwork] = useState(null)
  const [artworkSearch, setArtworkSearch] = useState('')
  const [artworkFilter, setArtworkFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [showEditModal, setShowEditModal] = useState(false)
  const [selectedArtwork, setSelectedArtwork] = useState(null)

  // Filter user's artworks
  const userArtworks = artworks.filter(artwork => artwork.artist_id === user?.id)
  
  const totalEarnings = userArtworks.reduce((sum, artwork) => sum + artwork.price, 0)
  const totalViews = userArtworks.reduce((sum, artwork) => sum + Math.floor(Math.random() * 1000), 0)
  const totalLikes = userArtworks.reduce((sum, artwork) => sum + Math.floor(Math.random() * 100), 0)
  const totalSales = Math.floor(userArtworks.length * 0.3) // Simulate 30% conversion rate

  // Enhanced stats with more metrics
  const stats = [
    { 
      label: 'Total Artworks', 
      value: userArtworks.length, 
      icon: Palette, 
      change: '+12%',
      changeType: 'positive',
      color: 'from-purple-500 to-purple-600'
    },
    { 
      label: 'Total Earnings', 
      value: `$${totalEarnings.toLocaleString()}`, 
      icon: DollarSign, 
      change: '+8%',
      changeType: 'positive',
      color: 'from-green-500 to-green-600'
    },
    { 
      label: 'Total Views', 
      value: totalViews.toLocaleString(), 
      icon: Eye, 
      change: '+25%',
      changeType: 'positive',
      color: 'from-blue-500 to-blue-600'
    },
    { 
      label: 'Total Likes', 
      value: totalLikes.toLocaleString(), 
      icon: Heart, 
      change: '+15%',
      changeType: 'positive',
      color: 'from-pink-500 to-pink-600'
    },
    { 
      label: 'Total Sales', 
      value: totalSales, 
      icon: Target, 
      change: '+5%',
      changeType: 'positive',
      color: 'from-orange-500 to-orange-600'
    },
    { 
      label: 'Conversion Rate', 
      value: '12.5%', 
      icon: TrendingUp, 
      change: '+2.1%',
      changeType: 'positive',
      color: 'from-indigo-500 to-indigo-600'
    }
  ]

  const handleEditArtwork = (artwork) => {
    setSelectedArtwork(artwork)
    setShowEditModal(true)
  }

  const handleSaveArtwork = async (updatedArtwork) => {
    try {
      await updateArtwork(selectedArtwork.id, {
        title: updatedArtwork.title,
        description: updatedArtwork.description,
        price: updatedArtwork.price,
        category: updatedArtwork.category
      })
      setShowEditModal(false)
      setSelectedArtwork(null)
    } catch (error) {
      console.error('Error updating artwork:', error)
      alert('Failed to update artwork. Please try again.')
    }
  }

  const handleDeleteArtwork = async (artworkId) => {
    if (window.confirm('Are you sure you want to delete this artwork?')) {
      try {
        await deleteArtwork(artworkId)
      } catch (error) {
        console.error('Error deleting artwork:', error)
        alert('Failed to delete artwork. Please try again.')
      }
    }
  }

  const handleShareArtwork = (artwork) => {
    if (navigator.share) {
      navigator.share({
        title: artwork.title,
        text: artwork.description,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('Link copied to clipboard!')
    }
  }

  const filteredArtworks = userArtworks.filter(artwork => {
    const matchesSearch = artwork.title.toLowerCase().includes(artworkSearch.toLowerCase()) ||
                         artwork.description.toLowerCase().includes(artworkSearch.toLowerCase())
    const matchesFilter = artworkFilter === 'all' || artwork.category === artworkFilter
    return matchesSearch && matchesFilter
  })

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'artworks', label: 'My Artworks', icon: Palette },
    { id: 'analytics', label: 'Analytics', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <User className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Sign In Required
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please sign in to view your profile
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="card p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="h-24 w-24 rounded-full border-4 border-purple-200 dark:border-purple-800"
              />
              <button className="absolute bottom-0 right-0 p-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition-colors duration-300">
                <Edit className="h-4 w-4" />
              </button>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {user.name}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {user.email}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <button className="btn-primary flex items-center space-x-2">
                  <Edit className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={signOut}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="card p-6 text-center group hover:scale-105 transition-all duration-300 hover:shadow-2xl"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${stat.color} text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                {stat.label}
              </div>
              <div className={`text-xs font-medium ${
                stat.changeType === 'positive' 
                  ? 'text-green-600 dark:text-green-400' 
                  : 'text-red-600 dark:text-red-400'
              }`}>
                {stat.change} from last month
              </div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="card">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-6">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-300 ${
                    activeTab === tab.id
                      ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Recent Activity
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="p-2 bg-green-100 dark:bg-green-900 rounded-full">
                        <Upload className="h-5 w-5 text-green-600 dark:text-green-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          Uploaded new artwork "Sunset Dreams"
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          2 hours ago
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-full">
                        <Eye className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          "Urban Symphony" received 25 new views
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          1 day ago
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div className="p-2 bg-red-100 dark:bg-red-900 rounded-full">
                        <Heart className="h-5 w-5 text-red-600 dark:text-red-400" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          "Ocean Waves" was liked by 5 users
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          3 days ago
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <button className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105">
                      <Upload className="h-6 w-6 mb-2" />
                      <div className="font-medium">Upload New Art</div>
                    </button>
                    <button className="p-4 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-lg hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105">
                      <BarChart3 className="h-6 w-6 mb-2" />
                      <div className="font-medium">View Analytics</div>
                    </button>
                    <button className="p-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-300 transform hover:scale-105">
                      <Settings className="h-6 w-6 mb-2" />
                      <div className="font-medium">Account Settings</div>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Enhanced Artworks Tab */}
            {activeTab === 'artworks' && (
              <div>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6 space-y-4 lg:space-y-0">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      My Artworks ({userArtworks.length})
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Manage and track your creative portfolio
                    </p>
                  </div>
                  <button className="btn-primary flex items-center space-x-2 hover:scale-105 transition-transform duration-300">
                    <Upload className="h-4 w-4" />
                    <span>Upload New</span>
                  </button>
                </div>

                {/* Search and Filter Bar */}
                <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 mb-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search artworks..."
                          className="input-field pl-10"
                          value={artworkSearch}
                          onChange={(e) => setArtworkSearch(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="md:w-48">
                      <select
                        className="input-field"
                        value={artworkFilter}
                        onChange={(e) => setArtworkFilter(e.target.value)}
                      >
                        <option value="all">All Categories</option>
                        <option value="Painting">Painting</option>
                        <option value="Digital Art">Digital Art</option>
                        <option value="Photography">Photography</option>
                        <option value="Abstract">Abstract</option>
                        <option value="Nature">Nature</option>
                        <option value="Portrait">Portrait</option>
                      </select>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={`p-2 rounded-lg transition-colors duration-300 ${
                          viewMode === 'grid'
                            ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                      >
                        <Palette className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={`p-2 rounded-lg transition-colors duration-300 ${
                          viewMode === 'list'
                            ? 'bg-purple-100 dark:bg-purple-900 text-purple-600 dark:text-purple-400'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                        }`}
                      >
                        <BarChart3 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {userArtworks.length === 0 ? (
                  <div className="text-center py-12">
                    <Palette className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      No artworks yet
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      Start your artistic journey by uploading your first artwork
                    </p>
                    <button className="btn-primary">
                      Upload Your First Artwork
                    </button>
                  </div>
                ) : (
                  <div className={viewMode === 'grid' ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
                    {filteredArtworks.map((artwork, index) => (
                      <div 
                        key={artwork.id} 
                        className={`card group overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl ${
                          viewMode === 'list' ? 'flex flex-col md:flex-row' : ''
                        }`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className={`relative ${viewMode === 'list' ? 'md:w-48 flex-shrink-0' : ''}`}>
                          <img
                            src={artwork.image}
                            alt={artwork.title}
                            className={`object-cover group-hover:scale-105 transition-transform duration-300 ${
                              viewMode === 'list' ? 'w-full h-48 md:h-32' : 'w-full h-48'
                            }`}
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                              <button
                                onClick={() => handleEditArtwork(artwork)}
                                className="p-2 rounded-full bg-white text-gray-600 hover:text-blue-500 transition-colors duration-300 hover:scale-110"
                                title="Edit artwork"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleShareArtwork(artwork)}
                                className="p-2 rounded-full bg-white text-gray-600 hover:text-green-500 transition-colors duration-300 hover:scale-110"
                                title="Share artwork"
                              >
                                <Share2 className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteArtwork(artwork.id)}
                                className="p-2 rounded-full bg-white text-gray-600 hover:text-red-500 transition-colors duration-300 hover:scale-110"
                                title="Delete artwork"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                          <div className="absolute top-2 right-2">
                            <span className="bg-white dark:bg-gray-800 text-gray-900 dark:text-white px-2 py-1 rounded-full text-xs font-medium shadow-lg">
                              {artwork.category}
                            </span>
                          </div>
                          <div className="absolute top-2 left-2">
                            <div className="flex items-center space-x-1 bg-white dark:bg-gray-800 rounded-full px-2 py-1 text-xs font-medium shadow-lg">
                              <Star className="h-3 w-3 text-yellow-500 fill-current" />
                              <span className="text-gray-900 dark:text-white">4.8</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-300">
                                {artwork.title}
                              </h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2 line-clamp-2">
                                {artwork.description}
                              </p>
                            </div>
                            {viewMode === 'list' && (
                              <div className="ml-4">
                                <button className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-300">
                                  <MoreVertical className="h-4 w-4" />
                                </button>
                              </div>
                            )}
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-1">
                              <DollarSign className="h-4 w-4 text-green-600" />
                              <span className="font-bold text-gray-900 dark:text-white">
                                {artwork.price}
                              </span>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                              <div className="flex items-center space-x-1 hover:text-blue-500 transition-colors duration-300">
                                <Eye className="h-4 w-4" />
                                <span>{Math.floor(Math.random() * 1000)}</span>
                              </div>
                              <div className="flex items-center space-x-1 hover:text-red-500 transition-colors duration-300">
                                <Heart className="h-4 w-4" />
                                <span>{Math.floor(Math.random() * 100)}</span>
                              </div>
                              <div className="flex items-center space-x-1 hover:text-green-500 transition-colors duration-300">
                                <ShoppingCart className="h-4 w-4" />
                                <span>{Math.floor(Math.random() * 20)}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                              <div className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>Uploaded 2 days ago</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <TrendingUp className="h-3 w-3 text-green-500" />
                                <span>+12% views</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Performance Analytics
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Track your artwork performance and audience engagement
                  </p>
                </div>

                {/* Analytics Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="card p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
                        <TrendingUp className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">+25%</span>
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">2,847</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Views</p>
                  </div>

                  <div className="card p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-red-100 dark:bg-red-900 rounded-full">
                        <Heart className="h-6 w-6 text-red-600 dark:text-red-400" />
                      </div>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">+18%</span>
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">342</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Likes</p>
                  </div>

                  <div className="card p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-green-100 dark:bg-green-900 rounded-full">
                        <ShoppingCart className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">+12%</span>
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">28</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Sales</p>
                  </div>

                  <div className="card p-6 hover:scale-105 transition-transform duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
                        <DollarSign className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <span className="text-sm text-green-600 dark:text-green-400 font-medium">+8%</span>
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">$8,420</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Revenue</p>
                  </div>
                </div>

                {/* Top Performing Artworks */}
                <div className="card p-6">
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Top Performing Artworks
                  </h4>
                  <div className="space-y-4">
                    {userArtworks.slice(0, 3).map((artwork, index) => (
                      <div key={artwork.id} className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                            {index + 1}
                          </div>
                        </div>
                        <img
                          src={artwork.image}
                          alt={artwork.title}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900 dark:text-white">{artwork.title}</h5>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{artwork.category}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-gray-900 dark:text-white">${artwork.price}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {Math.floor(Math.random() * 500)} views
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Engagement Metrics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card p-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Engagement Rate
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Likes per View</span>
                        <span className="font-medium text-gray-900 dark:text-white">12.3%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" style={{ width: '12.3%' }}></div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Sales per View</span>
                        <span className="font-medium text-gray-900 dark:text-white">2.1%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-teal-500 h-2 rounded-full" style={{ width: '2.1%' }}></div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Share Rate</span>
                        <span className="font-medium text-gray-900 dark:text-white">5.7%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full" style={{ width: '5.7%' }}></div>
                      </div>
                    </div>
                  </div>

                  <div className="card p-6">
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Audience Insights
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">Global Reach</span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">45 countries</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Users className="h-5 w-5 text-green-600 dark:text-green-400" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">Active Followers</span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">1,247</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <MessageCircle className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">Comments</span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">89</span>
                      </div>
                      
                      <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <Bookmark className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                          <span className="text-sm text-gray-700 dark:text-gray-300">Bookmarks</span>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">156</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Account Settings
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Display Name
                      </label>
                      <input
                        type="text"
                        defaultValue={user.name}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        defaultValue={user.email}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Bio
                      </label>
                      <textarea
                        rows={3}
                        className="input-field resize-none"
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Notification Settings
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                        Email notifications for new likes
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="rounded" />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                        Email notifications for new views
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded" />
                      <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                        Weekly summary emails
                      </span>
                    </label>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button className="btn-primary">
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Artwork Modal */}
      <EditArtworkModal
        artwork={selectedArtwork}
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false)
          setSelectedArtwork(null)
        }}
        onSave={handleSaveArtwork}
      />
    </div>
  )
}

export default Profile
