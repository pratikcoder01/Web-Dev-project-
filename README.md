# Art Gallery Showcase

A modern, responsive Art Gallery Showcase website built with React, Vite, and TailwindCSS. This platform allows artists to showcase their work and art enthusiasts to discover and purchase beautiful artworks.

## Features

### 🎨 Core Features
- **Landing Page** - Clean hero section with navigation and tagline
- **Authentication** - Beautiful sign in/sign up forms with validation
- **Gallery** - Grid display of artworks with search, filter, and cart functionality
- **Upload System** - Artists can upload images, descriptions, and set prices
- **Profile Management** - Artists can manage their artworks and view analytics
- **Shopping Cart** - Add artworks to cart with quantity management

### 🎯 User Experience
- **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- **Dark/Light Mode** - Toggle between themes with smooth transitions
- **Smooth Animations** - Hover effects, transitions, and loading states
- **Modern UI** - Clean, professional design with TailwindCSS components

### 🔧 Technical Features
- **React 18** - Modern React with hooks and context
- **Vite** - Fast development and build tool
- **TailwindCSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Context API** - State management for theme, auth, and art data
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd art-gallery-showcase
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Navbar.jsx      # Navigation bar with theme toggle
│   └── Footer.jsx      # Footer with social links
├── contexts/           # React contexts for state management
│   ├── ThemeContext.jsx    # Dark/light mode management
│   ├── AuthContext.jsx     # Authentication state
│   └── ArtContext.jsx      # Artworks and cart management
├── pages/              # Page components
│   ├── Landing.jsx     # Homepage with hero section
│   ├── SignIn.jsx      # Sign in form
│   ├── SignUp.jsx      # Sign up form
│   ├── Gallery.jsx     # Artworks gallery with filters
│   ├── Upload.jsx      # Upload artwork form
│   └── Profile.jsx     # User profile and artwork management
├── App.jsx             # Main app component with routing
├── main.jsx            # App entry point
└── index.css           # Global styles and Tailwind imports
```

## Features Overview

### 🏠 Landing Page
- Hero section with gradient background
- Feature highlights with icons
- Statistics section
- Call-to-action sections
- Responsive design

### 🔐 Authentication
- Sign in and sign up forms
- Form validation
- Password visibility toggle
- Demo credentials provided
- Beautiful form styling

### 🖼️ Gallery
- Grid and list view modes
- Search functionality
- Category filtering
- Price sorting
- Add to cart functionality
- Hover animations
- Responsive grid layout

### 📤 Upload System
- Image upload with preview
- Form validation
- Category selection
- Price setting
- Description field
- Upload progress indication

### 👤 Profile Management
- User profile overview
- Statistics dashboard
- Artwork management
- Edit and delete functionality
- Settings panel
- Activity feed

### 🛒 Shopping Cart
- Add/remove items
- Quantity management
- Cart total calculation
- Persistent cart state

## Customization

### Theme Customization
The app uses TailwindCSS with custom color schemes. You can modify colors in `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#f0f9ff',
        500: '#3b82f6',
        900: '#1e3a8a',
      }
    }
  }
}
```

### Adding New Features
1. Create new components in the `components/` directory
2. Add new pages in the `pages/` directory
3. Update routing in `App.jsx`
4. Add new context providers if needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Demo

You can test the application with these demo credentials:
- **Email**: demo@artgallery.com
- **Password**: demo123

## Support

If you have any questions or need help, please open an issue in the repository.

---

Built with ❤️ using React, Vite, and TailwindCSS
