# Personal Website Backend

A simple Express.js backend API for the personal website frontend.

## Quick Start

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:8000`

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/profiles` - Get profile data
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/blogs` - Get all blog posts
- `GET /api/blogs/published` - Get published blog posts

## Development

For development with auto-restart:
```bash
npm run dev
```

## Frontend Integration

The frontend is configured to automatically fallback to mock data if the backend is not available, so you can run the frontend independently.




