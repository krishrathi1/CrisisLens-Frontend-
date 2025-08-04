# Google Maps Setup Guide

This guide will help you set up Google Maps for the CrisisLens application.

## 🗺️ **Why Google Maps?**

- **Street View**: See actual street-level imagery of disaster locations
- **Better Detail**: More detailed maps with roads, buildings, and landmarks
- **Familiar Interface**: Users are familiar with Google Maps
- **Rich Features**: Street View, satellite view, terrain view
- **Better Performance**: Optimized loading and rendering

## 🔑 **Getting Your Google Maps API Key**

### Step 1: Go to Google Cloud Console
1. Visit [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account

### Step 2: Create a New Project
1. Click on the project dropdown at the top
2. Click "New Project"
3. Enter a project name (e.g., "CrisisLens")
4. Click "Create"

### Step 3: Enable Maps JavaScript API
1. In the left sidebar, click "APIs & Services" > "Library"
2. Search for "Maps JavaScript API"
3. Click on "Maps JavaScript API"
4. Click "Enable"

### Step 4: Create API Key
1. Go to "APIs & Services" > "Credentials"
2. Click "Create Credentials" > "API Key"
3. Copy the generated API key

### Step 5: Restrict the API Key (Recommended)
1. Click on the API key you just created
2. Under "Application restrictions", select "HTTP referrers"
3. Add your domain: `http://localhost:5174/*`
4. Under "API restrictions", select "Restrict key"
5. Select "Maps JavaScript API"
6. Click "Save"

## ⚙️ **Configure the Application**

### Step 1: Update the API Key
1. Open `src/config/maps.ts`
2. Replace `'YOUR_GOOGLE_MAPS_API_KEY'` with your actual API key:

```typescript
export const GOOGLE_MAPS_CONFIG = {
  API_KEY: 'AIzaSyYourActualApiKeyHere', // Replace this
  // ... rest of config
};
```

### Step 2: Test the Application
1. Start the frontend: `npm run dev`
2. Open http://localhost:5174
3. You should see Google Maps with Street View controls

## 🎯 **Features You'll Get**

- **Interactive Map**: Click and drag to navigate
- **Street View**: Click the Street View icon to see street-level imagery
- **Satellite View**: Switch to satellite imagery
- **Disaster Markers**: Color-coded markers for different disaster types
- **Info Windows**: Click markers to see disaster details
- **Zoom Controls**: Standard Google Maps zoom controls
- **Fullscreen Mode**: Fullscreen map view

## 🚨 **Troubleshooting**

### Map Not Loading
- Check if your API key is correct
- Ensure Maps JavaScript API is enabled
- Check browser console for errors

### API Key Errors
- Make sure you've enabled billing (Google Maps requires billing)
- Check if the API key is restricted properly
- Verify the domain restrictions

### Street View Not Working
- Street View requires additional permissions
- Some areas may not have Street View coverage
- Check if the location has Street View data

## 💰 **Costs**

- **Free Tier**: $200 credit per month
- **Maps JavaScript API**: $7 per 1000 map loads
- **Street View**: $7 per 1000 requests
- **For development**: Usually within free tier limits

## 🔒 **Security Best Practices**

1. **Restrict API Key**: Always restrict your API key to specific domains
2. **Monitor Usage**: Set up billing alerts
3. **Environment Variables**: Consider using environment variables for production
4. **HTTPS**: Use HTTPS in production

## 🎉 **You're Ready!**

Once you've configured your API key, you'll have:
- ✅ Beautiful Google Maps integration
- ✅ Street View for disaster locations
- ✅ Better user experience
- ✅ More detailed map information
- ✅ Familiar Google Maps interface

The map will no longer look empty and will show rich, detailed information about disaster locations! 