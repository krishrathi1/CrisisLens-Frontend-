import { useEffect, useRef } from 'react';
import { useDisasterStore } from '../zustand/useDisasterStore';

/**
 * Hook to initialize data when the app starts or page refreshes
 */
export const useDataInitializer = () => {
    const { disasters, fetchDisasters, loading } = useDisasterStore();
    const hasInitialized = useRef(false);

    useEffect(() => {
        // Only initialize once and if we don't have data
        if (!hasInitialized.current && disasters.length === 0 && !loading) {
            hasInitialized.current = true;
            console.log('🚀 Initializing disaster data...');
            fetchDisasters();
        }
    }, [disasters.length, fetchDisasters, loading]);

    return {
        isInitialized: disasters.length > 0 || hasInitialized.current,
        hasData: disasters.length > 0
    };
};