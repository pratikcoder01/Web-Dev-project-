import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { 
  ArrowRight, 
  Palette, 
  Users, 
  Star, 
  Shield,
  Sparkles,
  Camera,
  Brush
} from 'lucide-react'

const Landing = () => {
  const { user } = useAuth()

  const features = [
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Discover Art",
      description: "Explore thousands of unique artworks from talented artists worldwide."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Connect Artists",
      description: "Build a community of artists and art enthusiasts."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Secure Platform",
      description: "Safe and secure transactions with buyer protection."
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Quality Assured",
      description: "Curated collection of high-quality, authentic artworks."
    }
  ]

  const stats = [
    { number: "10K+", label: "Artworks" },
    { number: "2K+", label: "Artists" },
    { number: "50K+", label: "Happy Customers" },
    { number: "99%", label: "Satisfaction Rate" }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 fade-in-up">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Discover
                  <span className="block gradient-text floating-animation">
                    Amazing Art
                  </span>
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed slide-in-left">
                  Connect with talented artists, discover unique artworks, and bring beauty into your space. 
                  Your journey into the world of art starts here.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 bounce-in">
                {user ? (
                  <>
                    <Link to="/gallery" className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2 magnetic-hover">
                      <span>Explore Gallery</span>
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                    <Link to="/upload" className="btn-secondary text-lg px-8 py-4 flex items-center justify-center space-x-2 magnetic-hover">
                      <span>Upload Art</span>
                      <Sparkles className="h-5 w-5" />
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/signup" className="btn-primary text-lg px-8 py-4 flex items-center justify-center space-x-2 magnetic-hover">
                      <span>Get Started</span>
                      <ArrowRight className="h-5 w-5" />
                    </Link>
                    <Link to="/gallery" className="btn-secondary text-lg px-8 py-4 flex items-center justify-center space-x-2 magnetic-hover">
                      <span>Browse Gallery</span>
                      <Palette className="h-5 w-5" />
                    </Link>
                  </>
                )}
              </div>
            </div>
            
            <div className="relative slide-in-right">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="glass-effect rounded-2xl p-6 hover-lift magnetic-hover">
                    <Camera className="h-12 w-12 text-purple-300 mb-4 magnetic-hover" />
                    <h3 className="text-lg font-semibold">Photography</h3>
                    <p className="text-sm text-gray-300">Stunning visual stories</p>
                  </div>
                  <div className="glass-effect rounded-2xl p-6 hover-lift magnetic-hover">
                    <Brush className="h-12 w-12 text-blue-300 mb-4 magnetic-hover" />
                    <h3 className="text-lg font-semibold">Paintings</h3>
                    <p className="text-sm text-gray-300">Traditional & modern</p>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="glass-effect rounded-2xl p-6 hover-lift magnetic-hover">
                    <Palette className="h-12 w-12 text-pink-300 mb-4 magnetic-hover" />
                    <h3 className="text-lg font-semibold">Digital Art</h3>
                    <p className="text-sm text-gray-300">Creative expressions</p>
                  </div>
                  <div className="glass-effect rounded-2xl p-6 hover-lift magnetic-hover">
                    <Sparkles className="h-12 w-12 text-yellow-300 mb-4 magnetic-hover" />
                    <h3 className="text-lg font-semibold">Mixed Media</h3>
                    <p className="text-sm text-gray-300">Unique combinations</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose ArtGallery?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              We provide the perfect platform for artists to showcase their work and for art lovers to discover amazing pieces.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Ready to Start Your Art Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of artists and art enthusiasts in our vibrant community.
          </p>
          {!user && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="bg-white text-purple-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
                Sign Up Now
              </Link>
              <Link to="/gallery" className="border-2 border-white text-white hover:bg-white hover:text-purple-600 font-semibold py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
                Explore Gallery
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Landing
