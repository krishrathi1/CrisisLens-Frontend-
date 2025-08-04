# CrisisLens Setup Guide

Quick setup guide for running the integrated CrisisLens application.

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB database
- Mapbox API key (already configured)

## Quick Start

### 1. Backend Setup

```bash
# Navigate to backend directory
cd CrisisLens-Backend

# Install dependencies
npm install

# Create .env file
echo "MONGO_URI=your_mongodb_connection_string" > .env

# Start the server
npm run dev
```

The backend will start on `http://localhost:5000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd CrisisLens-Frontend-

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will start on `http://localhost:5173`

### 3. Test Integration

```bash
# In the frontend directory
node test-integration.js
```

## What's Integrated

✅ **Real-time Data Fetching** - Frontend automatically loads disaster data from MongoDB
✅ **Interactive Map** - Disaster markers appear on the map with real data
✅ **Disaster Details** - Click markers to view detailed disaster information
✅ **State Management** - Centralized state with loading and error handling
✅ **API Service Layer** - Clean separation of concerns
✅ **Filtering Support** - Filter by type and location
✅ **Statistics** - Disaster statistics and analytics

## Key Features

- **Dashboard**: Overview of all disasters with filtering
- **Interactive Map**: Real-time disaster visualization
- **Disaster Reports**: Detailed view of individual disasters
- **Statistics**: Analytics and insights
- **Responsive Design**: Works on desktop and mobile

## Troubleshooting

### Backend Issues
- Check MongoDB connection string in `.env`
- Ensure MongoDB is running
- Verify port 5000 is available

### Frontend Issues
- Check if backend is running on port 5000
- Clear browser cache
- Check browser console for errors

### Data Issues
- Ensure MongoDB has disaster data
- Check API endpoints are responding
- Verify data format matches expected schema

## API Endpoints

- `GET /api/disasters` - All disasters
- `GET /api/disasters/:id` - Specific disaster
- `GET /api/disasters/type/:type` - Filter by type
- `GET /api/disasters/location/:location` - Filter by location
- `GET /api/disasters/stats/summary` - Statistics

## Development

The integration uses:
- **Zustand** for state management
- **Axios** for API calls
- **React Router** for navigation
- **Mapbox GL** for maps
- **Tailwind CSS** for styling

## Next Steps

1. Add user authentication
2. Implement real-time updates
3. Add more filtering options
4. Enhance data visualization
5. Add mobile app support 