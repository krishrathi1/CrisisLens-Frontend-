import axios from 'axios';
import { Disaster } from '../types/disaster';

const API_BASE_URL = 'http://localhost:5000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 5000, // Reduced timeout for faster response
});

// Types for API responses
export interface DisasterStats {
  totalDisasters: number;
  disasterTypes: number;
  locations: number;
  typeStats: Array<{ _id: string; count: number }>;
  recentDisasters: number;
}

// API service class
export class DisasterApiService {
  // Get all disasters with optional filtering
  static async getAllDisasters(params?: {
    type?: string;
    location?: string;
    limit?: number;
  }): Promise<Disaster[]> {
    try {
      const response = await apiClient.get('/api/disasters', { params });
      // Handle both old and new response formats
      if (response.data && response.data.data) {
        return response.data.data; // New format: { data: disasters }
      }
      return response.data; // Old format: direct array
    } catch (error) {
      console.error('Error fetching all disasters:', error);
      throw new Error('Failed to fetch disasters');
    }
  }

  // Get disaster by ID
  static async getDisasterById(id: string): Promise<Disaster> {
    try {
      const response = await apiClient.get(`/api/disasters/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching disaster with ID ${id}:`, error);
      throw new Error('Failed to fetch disaster details');
    }
  }

  // Get disasters by type
  static async getDisastersByType(type: string): Promise<Disaster[]> {
    try {
      const response = await apiClient.get(`/api/disasters/type/${type}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching disasters by type ${type}:`, error);
      throw new Error('Failed to fetch disasters by type');
    }
  }

  // Get disasters by location
  static async getDisastersByLocation(location: string): Promise<Disaster[]> {
    try {
      const response = await apiClient.get(`/api/disasters/location/${location}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching disasters by location ${location}:`, error);
      throw new Error('Failed to fetch disasters by location');
    }
  }

  // Get disaster statistics
  static async getDisasterStats(): Promise<DisasterStats> {
    try {
      const response = await apiClient.get('/api/disasters/stats/summary');
      return response.data;
    } catch (error) {
      console.error('Error fetching disaster statistics:', error);
      throw new Error('Failed to fetch disaster statistics');
    }
  }

  // Get filtered disasters (using query parameters)
  static async getFilteredDisasters(filters: {
    type?: string;
    location?: string;
    limit?: number;
  }): Promise<Disaster[]> {
    try {
      const response = await apiClient.get('/api/disasters', { params: filters });
      // Handle both old and new response formats
      if (response.data && response.data.data) {
        return response.data.data; // New format: { data: disasters }
      }
      return response.data; // Old format: direct array
    } catch (error) {
      console.error('Error fetching filtered disasters:', error);
      throw new Error('Failed to fetch filtered disasters');
    }
  }
}

// Export the apiClient for direct use if needed
export { apiClient }; 