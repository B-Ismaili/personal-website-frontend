import API_CONFIG from '../config/api';

const API_BASE_URL = API_CONFIG.BASE_URL;

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    // Add auth token if available
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, config);
      
      // Handle 401 errors
      if (response.status === 401) {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Handle different response formats
      if (data.success && data.data) {
        return { data: data.data };
      } else if (data.data) {
        return data;
      } else {
        return data;
      }
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // Profile methods
  async getProfiles() {
    return this.request('/profiles');
  }

  async getProfile(id) {
    return this.request(`/profiles/${id}`);
  }

  // Project methods
  async getProjects() {
    return this.request('/projects');
  }

  async getFeaturedProjects() {
    return this.request('/projects/featured');
  }

  async getProject(id) {
    return this.request(`/projects/${id}`);
  }


  // Skill methods
  async getSkills() {
    return this.request('/skills');
  }

  async getFeaturedSkills() {
    return this.request('/skills/featured');
  }

  async getSkillsByCategory(category) {
    return this.request(`/skills/by-category?category=${category}`);
  }

  // Experience methods
  async getExperiences() {
    return this.request('/experiences');
  }

  async getCurrentExperiences() {
    return this.request('/experiences/current');
  }

  // Services methods
  async getServices() {
    return this.request('/services');
  }

  async getService(id) {
    return this.request(`/services/${id}`);
  }

  async getFeaturedServices() {
    return this.request('/services/featured');
  }
}

// Export both the class instance and individual service objects for backward compatibility
const apiService = new ApiService();

// Legacy service objects for backward compatibility
export const profileService = {
  getAll: () => apiService.getProfiles(),
  getById: (id) => apiService.getProfile(id),
};

export const projectService = {
  getAll: () => apiService.getProjects(),
  getById: (id) => apiService.getProject(id),
  getFeatured: () => apiService.getFeaturedProjects(),
};


export const skillService = {
  getAll: () => apiService.getSkills(),
  getFeatured: () => apiService.getFeaturedSkills(),
  getByCategory: (category) => apiService.getSkillsByCategory(category),
};

export const experienceService = {
  getAll: () => apiService.getExperiences(),
  getCurrent: () => apiService.getCurrentExperiences(),
};

export const serviceService = {
  getAll: () => apiService.getServices(),
  getById: (id) => apiService.getService(id),
  getFeatured: () => apiService.getFeaturedServices(),
};

export default apiService;