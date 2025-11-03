import React from 'react';

const GradientProgressBar = ({ percentage = 0 }) => {
    // Ensure percentage is between 0 and 100
    const validPercentage = Math.min(Math.max(percentage, 0), 100);

    return (
        <div className="relative w-full h-8 bg-gray-200 rounded-2xl overflow-hidden">
            {/* Fill container with gradient */}
            <div
                className="h-full transition-all duration-300 ease-out rounded-2xl"
                style={{
                    width: `${validPercentage}%`,
                    background: 'linear-gradient(to right, #4CAF50, #C8E6C9)'
                }}
            />

            {/* Percentage text - centered and overlaid */}
            {/* <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-medium text-gray-700">
                    {validPercentage}%
                </span>
            </div> */}
        </div>
    );
};

export default GradientProgressBar;