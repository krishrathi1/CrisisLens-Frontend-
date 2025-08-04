"use client";
import React, { useEffect } from 'react';
import Disasters from './Disasters';
import { useDisasterStore } from '../../zustand/useDisasterStore';
import { GridLoader } from "react-spinners";

const Hero = () => {
    const { disasters, loading, error, fetchDisasters } = useDisasterStore();

    // Ensure data is fetched if not available
    useEffect(() => {
        if (disasters.length === 0 && !loading && !error) {
            console.log('🔄 Hero: Fetching disasters...');
            fetchDisasters();
        }
    }, [disasters.length, loading, error, fetchDisasters]);

    if (loading && disasters.length === 0) {
        return (
            <div className='p-2 h-full flex items-center justify-center'>
                <div className='text-center'>
                    <GridLoader color="#3B82F6" size={10} />
                    <p className='mt-4 text-gray-600'>Loading disaster data...</p>
                </div>
            </div>
        );
    }

    if (error && disasters.length === 0) {
        return (
            <div className='p-2 h-full flex items-center justify-center'>
                <div className='text-center text-red-600'>
                    <p className='mb-2'>Failed to load disaster data</p>
                    <button 
                        onClick={() => fetchDisasters()}
                        className='bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors'
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className='p-2 h-full overflow-y-auto'>
            <Disasters disasters={disasters} />
        </div>
    );
};

export default Hero;
