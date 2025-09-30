const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
const mockProfile = {
  id: 1,
  name: "John Doe",
  title: "Full Stack Developer",
  bio: "Passionate about creating beautiful, functional, and user-friendly digital experiences that make a difference.",
  email: "john@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  profile_image: null,
  github: "https://github.com/johndoe",
  linkedin: "https://linkedin.com/in/johndoe",
  twitter: "https://twitter.com/johndoe",
  website: "https://johndoe.dev"
};

const mockProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
    image: null,
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    github_url: "https://github.com/johndoe/ecommerce",
    live_url: "https://ecommerce-demo.com",
    featured: true
  },
  {
    id: 2,
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team collaboration features.",
    image: null,
    technologies: ["Vue.js", "Laravel", "MySQL", "WebSocket"],
    github_url: "https://github.com/johndoe/taskapp",
    live_url: "https://taskapp-demo.com",
    featured: true
  },
  {
    id: 3,
    title: "Weather Dashboard",
    description: "A responsive weather dashboard with location-based forecasts and interactive charts.",
    image: null,
    technologies: ["React", "TypeScript", "Chart.js", "OpenWeather API"],
    github_url: "https://github.com/johndoe/weather",
    live_url: "https://weather-demo.com",
    featured: false
  }
];

const mockBlogs = [
  {
    id: 1,
    title: "Getting Started with React Hooks",
    excerpt: "Learn how to use React Hooks to build more functional and reusable components.",
    content: "React Hooks revolutionized how we write React components...",
    author: "John Doe",
    published_at: "2024-01-15",
    views: 1250,
    featured: true
  },
  {
    id: 2,
    title: "Building Scalable APIs with Node.js",
    excerpt: "Best practices for creating maintainable and scalable REST APIs using Node.js and Express.",
    content: "When building APIs, scalability should be a primary concern...",
    author: "John Doe",
    published_at: "2024-01-10",
    views: 890,
    featured: false
  }
];

// Routes
app.get('/api/profiles', (req, res) => {
  res.json({ data: [mockProfile] });
});

app.get('/api/projects', (req, res) => {
  res.json({ data: mockProjects });
});

app.get('/api/projects/featured', (req, res) => {
  const featured = mockProjects.filter(p => p.featured);
  res.json({ data: featured });
});

app.get('/api/blogs', (req, res) => {
  res.json({ data: mockBlogs });
});

app.get('/api/blogs/published', (req, res) => {
  res.json({ data: mockBlogs });
});

app.get('/api/skills', (req, res) => {
  res.json({ data: [] });
});

app.get('/api/experiences', (req, res) => {
  res.json({ data: [] });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});




