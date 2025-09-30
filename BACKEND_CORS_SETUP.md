# Backend CORS Configuration Guide

## Problem
When running the frontend on different ports (e.g., 3001, 3002), the backend needs to be configured to allow requests from those ports due to CORS (Cross-Origin Resource Sharing) restrictions.

## Solutions

### 1. Laravel Backend (PHP)
Add to `config/cors.php`:
```php
<?php
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:3000',
        'http://localhost:3001', 
        'http://localhost:3002',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001',
        'http://127.0.0.1:3002',
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

### 2. Node.js/Express Backend
```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:3001',
    'http://localhost:3002',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:3001',
    'http://127.0.0.1:3002'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));
```

### 3. Python/Django Backend
Add to `settings.py`:
```python
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://localhost:3001",
    "http://localhost:3002",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://127.0.0.1:3002",
]

CORS_ALLOW_CREDENTIALS = True
```

## Environment Variables

### Frontend (.env file)
```env
# API Configuration
REACT_APP_API_URL=http://localhost:8000/api

# Development Configuration  
PORT=3000
```

### Backend Environment
Make sure your backend is running on the correct port and accessible.

## Testing

1. Start your backend on port 8000
2. Start your frontend on any port (3000, 3001, 3002, etc.)
3. Check browser console for CORS errors
4. Verify API calls work correctly

## Common Issues

1. **CORS Error**: Backend not allowing frontend origin
2. **Network Error**: Backend not running or wrong URL
3. **404 Error**: API endpoint not found
4. **500 Error**: Backend server error

## Debug Steps

1. Check browser Network tab for failed requests
2. Verify backend is running and accessible
3. Check CORS configuration in backend
4. Test API endpoints directly (Postman/curl)
5. Check console for error messages
