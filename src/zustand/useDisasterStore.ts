import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { Disaster } from "../types/disaster";
import { DisasterApiService, DisasterStats } from "../services/api";

interface DisasterStoreState {
    disasters: Disaster[];
    loading: boolean;
    error: string | null;
    section: "disasters" | "disasterinfo";
    selectedDisaster: Disaster | null;
    stats: DisasterStats | null;
    
    // Actions
    setDisasters: (disasters: Disaster[]) => void;
    setSection: (section: "disasters" | "disasterinfo") => void;
    setSelectedDisaster: (selectedDisaster: Disaster) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setStats: (stats: DisasterStats) => void;
    
    // API Actions
    fetchDisasters: (filters?: { type?: string; location?: string; limit?: number }) => Promise<void>;
    fetchDisasterById: (id: string) => Promise<void>;
    fetchDisastersByType: (type: string) => Promise<void>;
    fetchDisastersByLocation: (location: string) => Promise<void>;
    fetchDisasterStats: () => Promise<void>;
    fetchFilteredDisasters: (filters: { type?: string; location?: string; limit?: number }) => Promise<void>;
}

export const useDisasterStore = create<DisasterStoreState>()(
    persist(
        (set, get) => ({
            disasters: [],
            loading: false,
            error: null,
            section: "disasters",
            selectedDisaster: null,
            stats: null,
    
    // Basic setters
    setDisasters: (disasters) => set({ disasters }),
    setSection: (section) => set({ section }),
    setSelectedDisaster: (selectedDisaster) => set({ selectedDisaster }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
    setStats: (stats) => set({ stats }),
    
    // API Actions
    fetchDisasters: async (filters) => {
        set({ loading: true, error: null });
        try {
            const disasters = await DisasterApiService.getAllDisasters(filters);
            set({ disasters, loading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to fetch disasters', 
                loading: false 
            });
        }
    },
    
    fetchDisasterById: async (id: string) => {
        set({ loading: true, error: null });
        try {
            const disaster = await DisasterApiService.getDisasterById(id);
            set({ selectedDisaster: disaster, loading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to fetch disaster details', 
                loading: false 
            });
        }
    },
    
    fetchDisastersByType: async (type: string) => {
        set({ loading: true, error: null });
        try {
            const disasters = await DisasterApiService.getDisastersByType(type);
            set({ disasters, loading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to fetch disasters by type', 
                loading: false 
            });
        }
    },
    
    fetchDisastersByLocation: async (location: string) => {
        set({ loading: true, error: null });
        try {
            const disasters = await DisasterApiService.getDisastersByLocation(location);
            set({ disasters, loading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to fetch disasters by location', 
                loading: false 
            });
        }
    },

    fetchDisasterStats: async () => {
        set({ loading: true, error: null });
        try {
            const stats = await DisasterApiService.getDisasterStats();
            set({ stats, loading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to fetch disaster statistics', 
                loading: false 
            });
        }
    },

    fetchFilteredDisasters: async (filters) => {
        set({ loading: true, error: null });
        try {
            const disasters = await DisasterApiService.getFilteredDisasters(filters);
            set({ disasters, loading: false });
        } catch (error) {
            set({ 
                error: error instanceof Error ? error.message : 'Failed to fetch filtered disasters', 
                loading: false 
            });
        }
    },
        }),
        {
            name: 'disaster-storage', // unique name for localStorage key
            storage: createJSONStorage(() => localStorage), // use localStorage
            partialize: (state) => ({
                disasters: state.disasters,
                stats: state.stats,
                selectedDisaster: state.selectedDisaster,
            }), // only persist these fields, not loading/error states
        }
    )
);
