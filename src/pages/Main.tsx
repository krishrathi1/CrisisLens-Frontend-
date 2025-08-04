import React, { useState } from 'react'
import Hero from '../components/main/Hero'
import GoogleMap from '../components/main/GoogleMap'
import { FaMap, FaList, FaExpand, FaCompress, FaSync } from 'react-icons/fa'
import { useDisasterStore } from '../zustand/useDisasterStore'

const Main = () => {
    const [isMapExpanded, setIsMapExpanded] = useState(false)
    const { fetchDisasters, loading, disasters } = useDisasterStore()

    return (
        <div className='w-full h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col lg:flex-row overflow-hidden'>
            {/* Header (Mobile) */}
            <div className='lg:hidden bg-white shadow-sm border-b border-gray-200 p-4'>
                <div className='flex items-center justify-between'>
                    <div className='flex items-center space-x-3'>
                        <div className='w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center'>
                            <span className='text-white font-bold text-sm'>CL</span>
                        </div>
                        <h1 className='text-xl font-bold text-gray-800'>CrisisLens</h1>
                    </div>
                    <div className='flex items-center space-x-2'>
                        <button
                            onClick={() => fetchDisasters()}
                            disabled={loading}
                            className='flex items-center space-x-1 bg-green-600 text-white px-3 py-1.5 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50'
                            title='Refresh Data'
                        >
                            <FaSync className={`w-3 h-3 ${loading ? 'animate-spin' : ''}`} />
                            <span className='text-sm'>{disasters.length}</span>
                        </button>
                        <button
                            onClick={() => setIsMapExpanded(!isMapExpanded)}
                            className='flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors'
                        >
                            {isMapExpanded ? (
                                <>
                                    <FaList className='w-4 h-4' />
                                    <span>List View</span>
                                </>
                            ) : (
                                <>
                                    <FaMap className='w-4 h-4' />
                                    <span>Map View</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Desktop Layout */}
            <div className='hidden lg:flex w-full h-full'>
                {/* Left Panel - Disaster List */}
                <div className={`transition-all duration-300 ease-in-out ${isMapExpanded ? 'w-1/4' : 'w-1/2'} bg-white shadow-lg border-r border-gray-200`}>
                    <div className='h-full flex flex-col'>
                        <div className='p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600 text-white'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center space-x-3'>
                                    <div className='w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center'>
                                        <span className='text-white font-bold'>CL</span>
                                    </div>
                                    <div>
                                        <h1 className='text-2xl font-bold'>CrisisLens</h1>
                                        <p className='text-blue-100 text-sm'>Real-time Disaster Monitoring</p>
                                    </div>
                                </div>
                                <div className='flex items-center space-x-2'>
                                    <button
                                        onClick={() => fetchDisasters()}
                                        disabled={loading}
                                        className='flex items-center space-x-2 p-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-all disabled:opacity-50'
                                        title='Refresh Data'
                                    >
                                        <FaSync className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                                        <span className='text-sm font-medium'>{disasters.length}</span>
                                    </button>
                                    <button
                                        onClick={() => setIsMapExpanded(!isMapExpanded)}
                                        className='p-2 rounded-lg bg-white bg-opacity-20 hover:bg-opacity-30 transition-all'
                                        title={isMapExpanded ? 'Expand List' : 'Expand Map'}
                                    >
                                        {isMapExpanded ? <FaExpand className='w-5 h-5' /> : <FaCompress className='w-5 h-5' />}
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className='flex-1 overflow-hidden'>
                            <Hero />
                        </div>
                    </div>
                </div>

                {/* Right Panel - Map */}
                <div className={`transition-all duration-300 ease-in-out ${isMapExpanded ? 'w-3/4' : 'w-1/2'} bg-gray-100`}>
                    <GoogleMap />
                </div>
            </div>

            {/* Mobile Layout */}
            <div className='lg:hidden flex-1 overflow-hidden'>
                {isMapExpanded ? (
                    <div className='h-full'>
                        <GoogleMap />
                    </div>
                ) : (
                    <div className='h-full bg-white'>
                        <Hero />
                    </div>
                )}
            </div>

            {/* Floating Action Button for Mobile */}
            <div className='lg:hidden fixed bottom-6 right-6 z-50'>
                <button
                    onClick={() => setIsMapExpanded(!isMapExpanded)}
                    className='w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all flex items-center justify-center'
                >
                    {isMapExpanded ? <FaList className='w-6 h-6' /> : <FaMap className='w-6 h-6' />}
                </button>
            </div>
        </div>
    )
}

export default Main