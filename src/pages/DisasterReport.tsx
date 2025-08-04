import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import DisasterHeader from "../components/DisasterHeader";
import Description from "../components/Description";
import { useDisasterStore } from "../zustand/useDisasterStore";
import { Loader } from "../components/Loader";

const DisasterReport = () => {
    const { slug } = useParams();
    const { 
        selectedDisaster, 
        loading, 
        error, 
        fetchDisasterById 
    } = useDisasterStore();

    useEffect(() => {
        if (slug) {
            fetchDisasterById(slug);
        }
    }, [slug, fetchDisasterById]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <Loader />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center text-red-500">
                    <h2 className="text-xl font-semibold mb-2">Error</h2>
                    <p>{error}</p>
                </div>
            </div>
        );
    }

    if (!selectedDisaster) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-center text-gray-500">
                    <h2 className="text-xl font-semibold mb-2">Disaster Not Found</h2>
                    <p>The requested disaster could not be found.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full max-w-[80vw] mx-auto h-screen">
            <div className="w-full h-full flex flex-col justify-evenly">
                {/* Disaster Header */}
                <DisasterHeader disasterData={selectedDisaster} />
                {/* Disaster Description */}
                <Description disasterData={selectedDisaster} />
            </div>
        </div>
    );
};

export default DisasterReport;
