# Personal Website - React Frontend

A modern, responsive personal website built with React and Tailwind CSS. This frontend connects to a Laravel backend API to display portfolio information, blog posts, projects, and more.

## Features

### 🎨 Modern Design
- **Responsive Layout**: Mobile-first design that works on all devices
- **Smooth Animations**: CSS animations and transitions for better UX
- **Glass Morphism**: Modern glassmorphism effects and gradients
- **Dark Mode Ready**: Built with dark mode support in mind

### 📱 Sections
- **Hero Section**: Animated typing effect with profile information
- **About Section**: Personal information, skills, and work experience
- **Projects Section**: Portfolio showcase with filtering and hover effects
- **Blog Section**: Blog posts with reading time and view counts
- **Contact Section**: Contact form with validation and social links
- **Footer**: Newsletter signup and additional links

### 🚀 Technical Features
- **React 19**: Latest React with hooks and modern patterns
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Heroicons**: Beautiful SVG icons from Heroicons
- **Axios**: HTTP client for API communication
- **React Router**: Client-side routing
- **Responsive Design**: Mobile-first approach with breakpoints

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Laravel backend running on `http://localhost:8000`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd personal-website-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:8000/api
   ```

4. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/          # React components
│   ├── Header.js       # Navigation header
│   ├── Hero.js         # Hero section with animations
│   ├── About.js        # About section with skills/experience
│   ├── Projects.js     # Portfolio projects showcase
│   ├── Blog.js         # Blog posts section
│   ├── Contact.js      # Contact form and information
│   └── Footer.js       # Footer with links and newsletter
├── services/           # API services
│   └── api.js         # Axios configuration and API calls
├── App.js             # Main application component
├── App.css            # Custom CSS styles
└── index.js           # Application entry point
```

## API Integration

The frontend connects to a Laravel backend API with the following endpoints:

### Profiles
- `GET /api/profiles` - Get all profiles
- `GET /api/profiles/{id}` - Get specific profile

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/{id}` - Get specific project

### Blog Posts
- `GET /api/blogs` - Get all blog posts
- `GET /api/blogs/published` - Get published blog posts
- `POST /api/blogs/{id}/view` - Increment view count

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/featured` - Get featured skills
- `GET /api/skills/by-category` - Get skills by category

### Experience
- `GET /api/experiences` - Get all experiences
- `GET /api/experiences/current` - Get current experiences

## Customization

### Colors and Theming
The website uses a blue and purple color scheme. You can customize colors in the Tailwind configuration:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',    // Blue
        secondary: '#8b5cf6',  // Purple
        accent: '#ec4899',     // Pink
      }
    }
  }
}
```

### Content
Update the content by modifying the components or connecting to your own API endpoints.

### Styling
Custom styles are in `src/App.css`. The project uses Tailwind CSS for most styling with custom CSS for animations and effects.

## Performance Optimizations

- **Code Splitting**: Components are lazy-loaded for better performance
- **Image Optimization**: Responsive images with proper sizing
- **CSS Optimization**: Tailwind CSS purges unused styles
- **Bundle Analysis**: Use `npm run build` to analyze bundle size

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Build the project
2. Deploy the `build` folder to Netlify
3. Set environment variables in Netlify dashboard

### Deploy to Vercel
1. Connect your GitHub repository to Vercel
2. Set environment variables
3. Deploy automatically on push

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

If you have any questions or need help, please open an issue or contact me directly.

---

Made with ❤️ and lots of coffee ☕