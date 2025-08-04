// Google Maps Configuration
export const GOOGLE_MAPS_CONFIG = {
  // Google Maps API Key
  API_KEY: 'AIzaSyDVhfCcmITVyGYPba3Zr8E30mPoseleEL4',
  
  // Default map settings
  DEFAULT_CENTER: { lat: 20.5937, lng: 78.9629 }, // Center of India
  DEFAULT_ZOOM: 5,
  
  // Map styles for better visualization (simplified for faster loading)
  MAP_STYLES: [
    {
      featureType: "poi",
      stylers: [{ visibility: "off" }]
    },
    {
      featureType: "transit",
      stylers: [{ visibility: "off" }]
    }
  ],
  
  // Disaster type icons
  DISASTER_ICONS: {
    'Flood': 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
    'Earthquake': 'https://maps.google.com/mapfiles/ms/icons/orange-dot.png',
    'Cyclone': 'https://maps.google.com/mapfiles/ms/icons/yellow-dot.png',
    'Landslide': 'https://maps.google.com/mapfiles/ms/icons/brown-dot.png',
    'Fire': 'https://maps.google.com/mapfiles/ms/icons/red-dot.png',
    'Drought': 'https://maps.google.com/mapfiles/ms/icons/orange-dot.png',
    'Tsunami': 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png',
    'Other': 'https://maps.google.com/mapfiles/ms/icons/gray-dot.png'
  }
};

// Instructions for getting Google Maps API key:
// 1. Go to https://console.cloud.google.com/
// 2. Create a new project or select existing one
// 3. Enable Maps JavaScript API
// 4. Create credentials (API key)
// 5. Replace 'YOUR_GOOGLE_MAPS_API_KEY' with your actual API key
// 6. Restrict the API key to your domain for security 