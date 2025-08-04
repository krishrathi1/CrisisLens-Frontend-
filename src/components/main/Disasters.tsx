import React from 'react';
import { Disaster } from '../../types/disaster';
import FilterSection from './Header';
import DisasterCard from './DisasterCard';
import { useDisasterStore } from '../../zustand/useDisasterStore';
import DisasterInfo from './DisasterInfo'; // Ensure this import is correct

interface DisastersProps {
    disasters: Disaster[];
}

export function Disasters({ disasters }: DisastersProps) {
    const section = useDisasterStore((state) => state.section);

    // Ensure disasters is an array
    const disastersArray = Array.isArray(disasters) ? disasters : [];

    return (
        <div className='flex flex-col items-center p-4 w-full h-full'>
            <FilterSection />
            {section === "disasters" ? (
                disastersArray.length > 0 ? (
                    disastersArray.map((disaster) => (
                        <DisasterCard key={disaster._id} disasterData={disaster} />
                    ))
                ) : (
                    <div className="text-center text-gray-500 mt-8">
                        <p>No disasters found</p>
                        <p className="text-sm">Loading disaster data...</p>
                    </div>
                )
            ) : section === "disasterinfo" ? (
                <DisasterInfo />
            ) : null}
        </div>
    );
}

export default Disasters;
