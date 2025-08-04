# CrisisLens Frontend-Backend Integration

This document describes the integration between the CrisisLens Frontend and Backend applications.

## Overview

The integration provides a seamless connection between the React frontend and Node.js backend, enabling real-time disaster data visualization and management.

## Architecture

### Backend (Node.js + Express + MongoDB)
- **Port**: 5000
- **Database**: MongoDB with collection `indian_updated_disaster`
- **API Base URL**: `http://localhost:5000`

### Frontend (React + TypeScript + Vite)
- **Port**: 5173
- **State Management**: Zustand
- **API Client**: Axios

## API Endpoints

### Core Endpoints
- `GET /api/disasters` - Get all disasters with optional filtering
- `GET /api/disasters/:id` - Get disaster by ID
- `GET /api/disasters/type/:type` - Get disasters by type
- `GET /api/disasters/location/:location` - Get disasters by location
- `GET /api/disasters/stats/summary` - Get disaster statistics

### Query Parameters
- `type` - Filter by disaster type
- `location` - Filter by location
- `limit` - Limit number of results (default: 50)

## Key Features

### 1. Real-time Data Fetching
- Automatic data loading on component mount
- Loading states and error handling
- Optimistic updates

### 2. Interactive Map
- Real-time disaster markers on Mapbox
- Click to view disaster details
- Hover popups with disaster information

### 3. State Management
- Centralized state with Zustand
- API integration through service layer
- Loading and error states

### 4. Filtering and Search
- Filter by disaster type
- Filter by location
- Real-time search results

## Setup Instructions

### Backend Setup
1. Navigate to `CrisisLens-Backend`
2. Install dependencies: `npm install`
3. Create `.env` file with MongoDB URI:
   ```
   MONGO_URI=your_mongodb_connection_string
   ```
4. Start server: `npm run dev`

### Frontend Setup
1. Navigate to `CrisisLens-Frontend-`
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`

## File Structure

### Backend
```
CrisisLens-Backend/
├── index.js              # Main server file with API routes
├── package.json          # Dependencies
└── services/             # Additional services
```

### Frontend
```
CrisisLens-Frontend-/
├── src/
│   ├── services/
│   │   └── api.ts        # API service layer
│   ├── zustand/
│   │   └── useDisasterStore.ts  # State management
│   ├── components/
│   │   └── main/
│   │       ├── Map.tsx   # Interactive map component
│   │       └── Hero.tsx  # Main dashboard
│   └── pages/
│       └── DisasterReport.tsx  # Disaster detail page
```

## Data Flow

1. **Component Mount** → Store calls `fetchDisasters()`
2. **API Request** → Service layer makes HTTP request
3. **Backend Processing** → MongoDB query execution
4. **Response** → Data returned to frontend
5. **State Update** → Store updates with new data
6. **UI Update** → Components re-render with new data

## Error Handling

- Network errors are caught and displayed to users
- Loading states prevent multiple simultaneous requests
- Graceful fallbacks for missing data
- User-friendly error messages

## Performance Optimizations

- Debounced API calls
- Efficient state updates
- Optimized re-renders
- Cached API responses

## Security Considerations

- CORS configuration for local development
- Input validation on backend
- Error message sanitization
- Rate limiting (can be added)

## Future Enhancements

- Real-time updates with WebSocket
- Offline support with service workers
- Advanced filtering and search
- Data visualization improvements
- User authentication and authorization 