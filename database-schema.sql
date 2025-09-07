-- Art Gallery Showcase Database Schema
-- Run this in your Supabase SQL Editor

-- Enable Row Level Security
ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  avatar TEXT,
  bio TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create artworks table
CREATE TABLE IF NOT EXISTS artworks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100) NOT NULL,
  image_url TEXT NOT NULL,
  artist_id UUID REFERENCES users(id) ON DELETE CASCADE,
  is_featured BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create cart_items table
CREATE TABLE IF NOT EXISTS cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE,
  quantity INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, artwork_id)
);

-- Create artwork_analytics table
CREATE TABLE IF NOT EXISTS artwork_analytics (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  downloads INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(artwork_id)
);

-- Create favorites table
CREATE TABLE IF NOT EXISTS favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, artwork_id)
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  payment_intent_id VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  artwork_id UUID REFERENCES artworks(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_artworks_artist_id ON artworks(artist_id);
CREATE INDEX IF NOT EXISTS idx_artworks_category ON artworks(category);
CREATE INDEX IF NOT EXISTS idx_artworks_created_at ON artworks(created_at);
CREATE INDEX IF NOT EXISTS idx_cart_items_user_id ON cart_items(user_id);
CREATE INDEX IF NOT EXISTS idx_favorites_user_id ON favorites(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE artworks ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE artwork_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Create RLS policies

-- Users policies
CREATE POLICY "Users can view their own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Artworks policies
CREATE POLICY "Anyone can view active artworks" ON artworks
  FOR SELECT USING (is_active = true);

CREATE POLICY "Artists can insert their own artworks" ON artworks
  FOR INSERT WITH CHECK (auth.uid() = artist_id);

CREATE POLICY "Artists can update their own artworks" ON artworks
  FOR UPDATE USING (auth.uid() = artist_id);

CREATE POLICY "Artists can delete their own artworks" ON artworks
  FOR DELETE USING (auth.uid() = artist_id);

-- Cart items policies
CREATE POLICY "Users can view their own cart items" ON cart_items
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own cart items" ON cart_items
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own cart items" ON cart_items
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cart items" ON cart_items
  FOR DELETE USING (auth.uid() = user_id);

-- Analytics policies
CREATE POLICY "Anyone can view artwork analytics" ON artwork_analytics
  FOR SELECT USING (true);

CREATE POLICY "System can update analytics" ON artwork_analytics
  FOR ALL USING (true);

-- Favorites policies
CREATE POLICY "Users can view their own favorites" ON favorites
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own favorites" ON favorites
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own favorites" ON favorites
  FOR DELETE USING (auth.uid() = user_id);

-- Orders policies
CREATE POLICY "Users can view their own orders" ON orders
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own orders" ON orders
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Order items policies
CREATE POLICY "Users can view their own order items" ON order_items
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert their own order items" ON order_items
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE orders.id = order_items.order_id 
      AND orders.user_id = auth.uid()
    )
  );

-- Create functions for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_artworks_updated_at BEFORE UPDATE ON artworks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON cart_items
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_artwork_analytics_updated_at BEFORE UPDATE ON artwork_analytics
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert sample data
INSERT INTO users (id, email, name, avatar, bio) VALUES
  ('550e8400-e29b-41d4-a716-446655440000', 'demo@artgallery.com', 'Demo User', 'https://ui-avatars.com/api/?name=Demo+User&background=6366f1&color=fff', 'Demo user for testing the application'),
  ('550e8400-e29b-41d4-a716-446655440001', 'artist1@example.com', 'Sarah Johnson', 'https://ui-avatars.com/api/?name=Sarah+Johnson&background=8b5cf6&color=fff', 'Passionate painter specializing in landscapes'),
  ('550e8400-e29b-41d4-a716-446655440002', 'artist2@example.com', 'Michael Chen', 'https://ui-avatars.com/api/?name=Michael+Chen&background=3b82f6&color=fff', 'Digital artist creating futuristic concepts'),
  ('550e8400-e29b-41d4-a716-446655440003', 'artist3@example.com', 'Emma Davis', 'https://ui-avatars.com/api/?name=Emma+Davis&background=06b6d4&color=fff', 'Abstract artist exploring emotions through color'),
  ('550e8400-e29b-41d4-a716-446655440004', 'artist4@example.com', 'David Wilson', 'https://ui-avatars.com/api/?name=David+Wilson&background=10b981&color=fff', 'Nature photographer capturing wildlife moments'),
  ('550e8400-e29b-41d4-a716-446655440005', 'artist5@example.com', 'Lisa Rodriguez', 'https://ui-avatars.com/api/?name=Lisa+Rodriguez&background=f59e0b&color=fff', 'Space artist visualizing cosmic wonders'),
  ('550e8400-e29b-41d4-a716-446655440006', 'artist6@example.com', 'James Brown', 'https://ui-avatars.com/api/?name=James+Brown&background=ef4444&color=fff', 'Portrait artist specializing in character studies')
ON CONFLICT (id) DO NOTHING;

INSERT INTO artworks (title, description, price, category, image_url, artist_id) VALUES
  ('Sunset Dreams', 'A beautiful sunset painting capturing the essence of tranquility and peace.', 299.00, 'Painting', 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=500&h=500&fit=crop', '550e8400-e29b-41d4-a716-446655440001'),
  ('Urban Symphony', 'Modern cityscape with vibrant colors and dynamic composition representing urban life.', 450.00, 'Digital Art', 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500&h=500&fit=crop', '550e8400-e29b-41d4-a716-446655440002'),
  ('Ocean Waves', 'Abstract representation of ocean waves in motion, capturing the fluidity of water.', 350.00, 'Abstract', 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=500&fit=crop', '550e8400-e29b-41d4-a716-446655440003'),
  ('Forest Path', 'Peaceful forest scene with dappled sunlight filtering through ancient trees.', 275.00, 'Nature', 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&h=500&fit=crop', '550e8400-e29b-41d4-a716-446655440004'),
  ('Cosmic Dance', 'Stunning space art with swirling galaxies and stars in a cosmic ballet.', 520.00, 'Space', 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500&h=500&fit=crop', '550e8400-e29b-41d4-a716-446655440005'),
  ('Vintage Portrait', 'Classic portrait with vintage aesthetic and warm tones capturing timeless beauty.', 380.00, 'Portrait', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&h=500&fit=crop', '550e8400-e29b-41d4-a716-446655440006')
ON CONFLICT DO NOTHING;

-- Insert analytics data
INSERT INTO artwork_analytics (artwork_id, views, likes, shares, downloads) 
SELECT id, 
  FLOOR(RANDOM() * 1000) + 100,
  FLOOR(RANDOM() * 100) + 10,
  FLOOR(RANDOM() * 50) + 5,
  FLOOR(RANDOM() * 20) + 1
FROM artworks
ON CONFLICT (artwork_id) DO NOTHING;
