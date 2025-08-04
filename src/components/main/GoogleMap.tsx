"use client"
import React, { useRef, useEffect, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { useDisasterStore } from '../../zustand/useDisasterStore';
import { GridLoader } from "react-spinners";
import { GOOGLE_MAPS_CONFIG } from '../../config/maps';

interface GoogleMapProps {
  className?: string;
}

const GoogleMap: React.FC<GoogleMapProps> = ({ className = "w-full h-full" }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<google.maps.Map | null>(null);
  const markers = useRef<google.maps.Marker[]>([]);
  const infoWindows = useRef<google.maps.InfoWindow[]>([]);
  
  const { 
    disasters, 
    selectedDisaster, 
    section, 
    loading, 
    error,
    fetchDisasters,
    setSection,
    setSelectedDisaster 
  } = useDisasterStore();
  
  const [mapLoadingState, setMapLoadingState] = useState(true);
  const [mapError, setMapError] = useState<string | null>(null);

  // Initialize Google Maps immediately
  useEffect(() => {
    if (!mapRef.current) return;

    const loader = new Loader({
      apiKey: GOOGLE_MAPS_CONFIG.API_KEY,
      version: 'weekly',
      libraries: ['places']
    });

    loader.load().then(() => {
      if (!mapRef.current) return;

      // Initialize the map
      const map = new google.maps.Map(mapRef.current, {
        center: GOOGLE_MAPS_CONFIG.DEFAULT_CENTER,
        zoom: GOOGLE_MAPS_CONFIG.DEFAULT_ZOOM,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        mapTypeControl: true,
        streetViewControl: true,
        fullscreenControl: true,
        zoomControl: true,
        styles: GOOGLE_MAPS_CONFIG.MAP_STYLES
      });

      mapInstance.current = map;

      // Add custom controls
      const centerControl = document.createElement("div");
      centerControl.className = "custom-control";
      centerControl.innerHTML = `
        <button style="
          background: white;
          border: 2px solid #ccc;
          border-radius: 3px;
          box-shadow: 0 2px 6px rgba(0,0,0,.3);
          cursor: pointer;
          margin-bottom: 22px;
          text-align: center;
          padding: 8px;
          font-weight: bold;
        " onclick="window.centerMap()">
          Center Map
        </button>
      `;

      map.controls[google.maps.ControlPosition.TOP_CENTER].push(centerControl);

      // Add global function to center map
      (window as any).centerMap = () => {
        map.setCenter(GOOGLE_MAPS_CONFIG.DEFAULT_CENTER);
        map.setZoom(GOOGLE_MAPS_CONFIG.DEFAULT_ZOOM);
      };

      setMapLoadingState(false);
      
      // Fetch disasters after map is loaded
      fetchDisasters();
    }).catch((error) => {
      console.error('Error loading Google Maps:', error);
      setMapError('Failed to load Google Maps. Please check your API key.');
      setMapLoadingState(false);
    });
  }, [fetchDisasters]);

  // Update markers when disasters data changes
  useEffect(() => {
    if (!mapInstance.current || !disasters || disasters.length === 0) return;

    // Clear existing markers
    markers.current.forEach(marker => marker.setMap(null));
    infoWindows.current.forEach(infoWindow => infoWindow.close());
    markers.current = [];
    infoWindows.current = [];

    // Add new markers
    disasters.forEach((disaster, index) => {
      if (!disaster.coordinates || !disaster.coordinates.lat || !disaster.coordinates.lng) return;

      const position = {
        lat: disaster.coordinates.lat,
        lng: disaster.coordinates.lng
      };

      // Create marker with optimized settings
      const marker = new google.maps.Marker({
        position,
        map: mapInstance.current,
        title: disaster.title,
        icon: {
          url: GOOGLE_MAPS_CONFIG.DISASTER_ICONS[disaster.disasterType as keyof typeof GOOGLE_MAPS_CONFIG.DISASTER_ICONS] || GOOGLE_MAPS_CONFIG.DISASTER_ICONS['Other'],
          scaledSize: new google.maps.Size(24, 24), // Smaller icons for better performance
          origin: new google.maps.Point(0, 0),
          anchor: new google.maps.Point(12, 12)
        },
        // Remove animation for faster loading
        optimized: true
      });

      // Create info window
      const infoWindow = new google.maps.InfoWindow({
        content: `
          <div style="padding: 10px; max-width: 300px;">
            <h3 style="margin: 0 0 10px 0; color: #333; font-size: 16px; font-weight: bold;">
              ${disaster.title}
            </h3>
            <p style="margin: 5px 0; color: #666;">
              <strong>Type:</strong> ${disaster.disasterType}
            </p>
            <p style="margin: 5px 0; color: #666;">
              <strong>Location:</strong> ${disaster.location}
            </p>
            <p style="margin: 5px 0; color: #666;">
              <strong>Date:</strong> ${new Date(disaster.timestamp).toLocaleDateString()}
            </p>
            <button 
              onclick="window.selectDisaster('${disaster._id}')"
              style="
                background: #007bff;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 4px;
                cursor: pointer;
                margin-top: 10px;
              "
            >
              View Details
            </button>
          </div>
        `
      });

      // Add click event to marker
      marker.addListener('click', () => {
        infoWindows.current.forEach(iw => iw.close());
        infoWindow.open(mapInstance.current, marker);
      });

      // Add hover effect
      marker.addListener('mouseover', () => {
        marker.setAnimation(google.maps.Animation.BOUNCE);
      });

      marker.addListener('mouseout', () => {
        marker.setAnimation(null);
      });

      markers.current.push(marker);
      infoWindows.current.push(infoWindow);
    });

    // Add global function to select disaster
    (window as any).selectDisaster = (disasterId: string) => {
      const disaster = disasters.find(d => d._id === disasterId);
      if (disaster) {
        setSelectedDisaster(disaster);
        setSection('disasterinfo');
      }
    };

  }, [disasters, setSelectedDisaster, setSection]);

  // Handle selected disaster
  useEffect(() => {
    if (!mapInstance.current || !selectedDisaster || !selectedDisaster.coordinates) return;

    const position = {
      lat: selectedDisaster.coordinates.lat,
      lng: selectedDisaster.coordinates.lng
    };

    mapInstance.current.setCenter(position);
    mapInstance.current.setZoom(12);

    // Open info window for selected disaster
    const marker = markers.current.find(m => 
      m.getPosition()?.lat() === position.lat && 
      m.getPosition()?.lng() === position.lng
    );

    if (marker) {
      const infoWindow = infoWindows.current.find(iw => 
        iw.getContent()?.includes(selectedDisaster.title)
      );
      if (infoWindow) {
        infoWindow.open(mapInstance.current, marker);
      }
    }
  }, [selectedDisaster]);

  // Handle section changes
  useEffect(() => {
    if (!mapInstance.current) return;

    if (section === 'disasters') {
      mapInstance.current.setCenter(GOOGLE_MAPS_CONFIG.DEFAULT_CENTER);
      mapInstance.current.setZoom(GOOGLE_MAPS_CONFIG.DEFAULT_ZOOM);
      infoWindows.current.forEach(iw => iw.close());
    }
  }, [section]);

  // Show loading state if data is being fetched
  if (loading && disasters.length === 0) {
    return (
      <div className={`${className} relative`}>
        <div className="w-full h-full bg-gray-100 absolute z-20 flex flex-col justify-center gap-6 items-center">
          <GridLoader
            color={"#2e8bfd"}
            loading={true}
            size={30}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
          <div className="text-2xl text-blue-400">Loading Disaster Data</div>
          <div className="text-sm text-gray-500">Map is ready, fetching latest disaster information...</div>
        </div>
      </div>
    );
  }

  // Show error state if there's an error
  if (error && disasters.length === 0) {
    return (
      <div className={`${className} relative`}>
        <div className="w-full h-full bg-gray-100 absolute z-20 flex flex-col justify-center gap-6 items-center">
          <div className="text-center text-red-500">
            <h2 className="text-xl font-semibold mb-2">Error Loading Data</h2>
            <p>{error}</p>
          </div>
        </div>
      </div>
    );
  }

  // Show map error
  if (mapError) {
    return (
      <div className={`${className} relative`}>
        <div className="w-full h-full bg-gray-100 absolute z-20 flex flex-col justify-center gap-6 items-center">
          <div className="text-center text-red-500">
            <h2 className="text-xl font-semibold mb-2">Map Error</h2>
            <p>{mapError}</p>
            <p className="text-sm mt-2">Please check your Google Maps API key in src/config/maps.ts</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} relative`}>
      {/* Map container */}
      <div ref={mapRef} className="w-full h-full absolute z-10" />
      
      {/* Loading overlay for map initialization */}
      {mapLoadingState && (
        <div className="w-full h-full bg-white bg-opacity-90 absolute z-20 flex flex-col justify-center gap-6 items-center">
          <GridLoader
            color={"#2e8bfd"}
            loading={mapLoadingState}
            size={30}
            aria-label="Loading Spinner"
            data-testid="loader"
          />
          <div className="text-2xl text-blue-400">Loading Google Maps</div>
        </div>
      )}
      
      {/* Data loading indicator */}
      {loading && disasters.length === 0 && !mapLoadingState && (
        <div className="absolute top-4 right-4 z-30 bg-white bg-opacity-90 rounded-lg p-3 shadow-lg">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-sm text-gray-700">Loading disaster data...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default GoogleMap; 