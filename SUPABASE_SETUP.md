# Supabase Integration Setup Guide

This guide will help you set up Supabase for your Art Gallery Showcase application.

## 🚀 Quick Setup

### 1. Install Dependencies

```bash
npm install @supabase/supabase-js
```

### 2. Database Setup

1. **Go to your Supabase Dashboard**: https://supabase.com/dashboard
2. **Open SQL Editor**: Click on "SQL Editor" in the left sidebar
3. **Run the Schema**: Copy and paste the contents of `database-schema.sql` into the SQL editor and run it

### 3. Environment Variables

Create a `.env` file in your project root:

```env
VITE_SUPABASE_URL=https://fuzdvrgdpvpntjazzcke.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ1emR2cmdkcHZwbnRqYXp6Y2tlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcyMTk4ODksImV4cCI6MjA3Mjc5NTg4OX0.ciios2x2SoSxe8rHGti_06j-jelf9CqO5I6XP7hNlnk
```

### 4. Authentication Setup

1. **Go to Authentication Settings**: In your Supabase dashboard, go to Authentication > Settings
2. **Configure Site URL**: Set your site URL (e.g., `http://localhost:5173` for development)
3. **Enable Email Authentication**: Make sure email authentication is enabled

## 📊 Database Schema

The database includes the following tables:

### Users Table
- `id` (UUID, Primary Key)
- `email` (VARCHAR, Unique)
- `name` (VARCHAR)
- `avatar` (TEXT)
- `bio` (TEXT)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Artworks Table
- `id` (UUID, Primary Key)
- `title` (VARCHAR)
- `description` (TEXT)
- `price` (DECIMAL)
- `category` (VARCHAR)
- `image_url` (TEXT)
- `artist_id` (UUID, Foreign Key to Users)
- `is_featured` (BOOLEAN)
- `is_active` (BOOLEAN)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Cart Items Table
- `id` (UUID, Primary Key)
- `user_id` (UUID, Foreign Key to Users)
- `artwork_id` (UUID, Foreign Key to Artworks)
- `quantity` (INTEGER)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

### Analytics Table
- `id` (UUID, Primary Key)
- `artwork_id` (UUID, Foreign Key to Artworks)
- `views` (INTEGER)
- `likes` (INTEGER)
- `shares` (INTEGER)
- `downloads` (INTEGER)
- `created_at` (TIMESTAMP)
- `updated_at` (TIMESTAMP)

## 🔐 Row Level Security (RLS)

The database is configured with Row Level Security policies:

- **Users**: Can only view/update their own profile
- **Artworks**: Anyone can view active artworks, artists can manage their own
- **Cart Items**: Users can only manage their own cart
- **Analytics**: Public read access, system can update
- **Favorites**: Users can manage their own favorites

## 🎯 Features Enabled

### Authentication
- ✅ User registration and login
- ✅ Email/password authentication
- ✅ User profile management
- ✅ Session management

### Artwork Management
- ✅ Create, read, update, delete artworks
- ✅ Search and filter artworks
- ✅ Category-based filtering
- ✅ Artist-specific artwork management

### Shopping Cart
- ✅ Add/remove items from cart
- ✅ Update quantities
- ✅ Persistent cart across sessions
- ✅ User-specific cart management

### Analytics
- ✅ Track artwork views, likes, shares
- ✅ Performance metrics
- ✅ User engagement data

## 🧪 Testing

### Demo User
A demo user is created with the following credentials:
- **Email**: `demo@artgallery.com`
- **Password**: `demo123`

### Sample Data
The database includes sample artworks from different artists to test the application.

## 🔧 Configuration

### Supabase Client
The Supabase client is configured in `src/lib/supabase.js` with:
- Database connection
- Helper functions for all operations
- Error handling
- Data transformation

### Context Providers
- **AuthContext**: Manages user authentication and profile
- **ArtContext**: Manages artworks and cart operations

## 🚨 Important Notes

1. **API Keys**: The provided API keys are for development. For production, use environment variables.

2. **Row Level Security**: All tables have RLS enabled for security.

3. **Foreign Keys**: Proper relationships are established between tables.

4. **Indexes**: Database indexes are created for optimal performance.

5. **Triggers**: Automatic `updated_at` timestamp updates.

## 🐛 Troubleshooting

### Common Issues

1. **Authentication Errors**: Check if email authentication is enabled in Supabase
2. **RLS Errors**: Ensure user is authenticated and policies are correct
3. **Connection Issues**: Verify API keys and URL are correct
4. **Data Not Loading**: Check browser console for errors

### Debug Mode
Enable debug mode by adding to your `.env`:
```env
VITE_SUPABASE_DEBUG=true
```

## 📈 Next Steps

1. **File Upload**: Implement actual image upload to Supabase Storage
2. **Payment Integration**: Add Stripe or similar payment processing
3. **Email Notifications**: Set up email triggers for user actions
4. **Real-time Updates**: Enable real-time subscriptions for live updates
5. **Advanced Analytics**: Add more detailed analytics and reporting

## 🔗 Useful Links

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript)
- [Row Level Security Guide](https://supabase.com/docs/guides/auth/row-level-security)
- [Database Functions](https://supabase.com/docs/guides/database/functions)

---

Your Art Gallery Showcase is now fully integrated with Supabase! 🎨✨
