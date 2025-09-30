// Mock data for development
import { Profile, Project, Skill, Experience } from '../types';

export const mockProfile: Profile = {
  id: "1",
  name: "Bunjamin Ismaili",
  title: "Full Stack Developer",
  bio: "Passionate about creating beautiful, functional, and user-friendly digital experiences that make a difference.",
  email: "bunjamin@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  avatar: "/bunjamin.jpg", // Add your profile picture here
  resume_url: "/resume",
  social_links: [
    { id: "1", platform: "GitHub", url: "https://github.com/bunjamin", username: "bunjamin" },
    { id: "2", platform: "LinkedIn", url: "https://linkedin.com/in/bunjamin", username: "bunjamin" },
    { id: "3", platform: "Twitter", url: "https://twitter.com/bunjamin", username: "bunjamin" },
    { id: "4", platform: "Website", url: "https://bunjamin.dev", username: undefined }
  ],
  created_at: "2024-01-01T00:00:00Z",
  updated_at: "2024-01-01T00:00:00Z"
};

export const mockProjects: Project[] = [
  {
    id: "1",
    title: "E-Commerce Platform",
    description: "A full-stack e-commerce solution built with React, Node.js, and MongoDB. Features include user authentication, payment processing, and admin dashboard.",
    short_description: "Full-stack e-commerce solution with payment processing",
    image_url: undefined,
    technologies: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
    github_url: "https://github.com/bunjamin/ecommerce",
    live_url: "https://ecommerce-demo.com",
    featured: true,
    status: "completed",
    start_date: "2024-01-01",
    end_date: "2024-03-01",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-03-01T00:00:00Z"
  },
  {
    id: "2",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates and team collaboration features.",
    short_description: "Collaborative task management with real-time updates",
    image_url: undefined,
    technologies: ["Vue.js", "Laravel", "MySQL", "WebSocket"],
    github_url: "https://github.com/bunjamin/taskapp",
    live_url: "https://taskapp-demo.com",
    featured: true,
    status: "completed",
    start_date: "2024-02-01",
    end_date: "2024-04-01",
    created_at: "2024-02-01T00:00:00Z",
    updated_at: "2024-04-01T00:00:00Z"
  },
  {
    id: "3",
    title: "Weather Dashboard",
    description: "A responsive weather dashboard with location-based forecasts and interactive charts.",
    short_description: "Responsive weather dashboard with interactive charts",
    image_url: undefined,
    technologies: ["React", "TypeScript", "Chart.js", "OpenWeather API"],
    github_url: "https://github.com/bunjamin/weather",
    live_url: "https://weather-demo.com",
    featured: false,
    status: "completed",
    start_date: "2024-03-01",
    end_date: "2024-05-01",
    created_at: "2024-03-01T00:00:00Z",
    updated_at: "2024-05-01T00:00:00Z"
  },
  {
    id: "4",
    title: "Portfolio Website",
    description: "A modern, responsive portfolio website built with React and Tailwind CSS.",
    short_description: "Modern responsive portfolio website",
    image_url: undefined,
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    github_url: "https://github.com/bunjamin/portfolio",
    live_url: "https://bunjamin.dev",
    featured: true,
    status: "completed",
    start_date: "2024-04-01",
    end_date: "2024-06-01",
    created_at: "2024-04-01T00:00:00Z",
    updated_at: "2024-06-01T00:00:00Z"
  }
];

export const mockSkills: Skill[] = [
  {
    id: "1",
    name: "React",
    category: "Frontend",
    level: 5,
    icon: "⚛️",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "2",
    name: "JavaScript",
    category: "Frontend",
    level: 5,
    icon: "🟨",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "3",
    name: "TypeScript",
    category: "Frontend",
    level: 4,
    icon: "🔷",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "4",
    name: "Vue.js",
    category: "Frontend",
    level: 4,
    icon: "💚",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "5",
    name: "Node.js",
    category: "Backend",
    level: 4,
    icon: "🟢",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "6",
    name: "Laravel",
    category: "Backend",
    level: 4,
    icon: "🔴",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "7",
    name: "PHP",
    category: "Backend",
    level: 4,
    icon: "🐘",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "8",
    name: "MySQL",
    category: "Database",
    level: 4,
    icon: "🐬",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "9",
    name: "MongoDB",
    category: "Database",
    level: 3,
    icon: "🍃",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "10",
    name: "Git",
    category: "Tools",
    level: 5,
    icon: "📦",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "11",
    name: "Docker",
    category: "Tools",
    level: 3,
    icon: "🐳",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "12",
    name: "AWS",
    category: "Cloud",
    level: 3,
    icon: "☁️",
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  }
];

export const mockExperiences: Experience[] = [
  {
    id: "1",
    position: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    start_date: "2022-01-01",
    end_date: undefined,
    current: true,
    description: "Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices for code quality and performance.",
    technologies: ["React", "Node.js", "TypeScript", "AWS", "Docker", "MongoDB"],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "2",
    position: "Full Stack Developer",
    company: "Digital Innovations",
    location: "Remote",
    start_date: "2020-06-01",
    end_date: "2021-12-31",
    current: false,
    description: "Developed and maintained multiple client projects using modern web technologies. Collaborated with cross-functional teams to deliver high-quality software solutions.",
    technologies: ["Vue.js", "Laravel", "MySQL", "JavaScript", "Git"],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  },
  {
    id: "3",
    position: "Frontend Developer",
    company: "WebCraft Studio",
    location: "New York, NY",
    start_date: "2019-03-01",
    end_date: "2020-05-31",
    current: false,
    description: "Focused on creating responsive and interactive user interfaces. Worked closely with designers to implement pixel-perfect designs and optimize user experience.",
    technologies: ["React", "JavaScript", "CSS3", "HTML5", "Bootstrap"],
    created_at: "2024-01-01T00:00:00Z",
    updated_at: "2024-01-01T00:00:00Z"
  }
];

