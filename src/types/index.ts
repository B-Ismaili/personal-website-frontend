// Profile Types
export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  email: string;
  phone?: string;
  location: string;
  avatar?: string;
  resume_url?: string;
  social_links: SocialLink[];
  created_at: string;
  updated_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  username?: string;
  icon?: string;
}

// Project Types
export interface Project {
  id: string;
  title: string;
  description: string;
  short_description: string;
  image_url?: string;
  live_url?: string;
  github_url?: string;
  technologies: string[];
  featured: boolean;
  status: 'completed' | 'in_progress' | 'planned';
  start_date?: string;
  end_date?: string;
  created_at: string;
  updated_at: string;
}

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  price?: string;
  duration?: string;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

// Skill Types
export interface Skill {
  id: string;
  name: string;
  level: number; // 1-5
  category: string;
  icon?: string;
  created_at: string;
  updated_at: string;
}

// Experience Types
export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  start_date: string;
  end_date?: string;
  current: boolean;
  location?: string;
  technologies: string[];
  created_at: string;
  updated_at: string;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

// Newsletter Types
export interface NewsletterData {
  email: string;
  name?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  status: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

// Component Props Types
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// Theme Types
export type Theme = 'light' | 'dark';

// Loading States
export interface LoadingState {
  isLoading: boolean;
  error?: string;
}

// Navigation Types
export interface NavItem {
  name: string;
  href: string;
  external?: boolean;
}

// Footer Link Types
export interface FooterLinkGroup {
  [key: string]: NavItem[];
}

// Animation Types
export interface AnimationProps {
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
}

// Form Validation Types
export interface ValidationError {
  field: string;
  message: string;
}

// Toast Types
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}

// Modal Types
export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

// Search Types
export interface SearchFilters {
  query?: string;
  category?: string;
  tags?: string[];
  featured?: boolean;
}

// Pagination Types
export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

// SEO Types
export interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
}

