// API Configuration
const API_CONFIG = {
  // Base URL for API requests
  BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
  
  // Default headers for all requests
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  
  // Timeout for requests (in milliseconds)
  TIMEOUT: 10000,
  
  // CORS configuration
  CORS: {
    credentials: 'include',
    mode: 'cors'
  }
};

export default API_CONFIG;
