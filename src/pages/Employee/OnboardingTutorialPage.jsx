import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import HumanityFounderNavbarLogo from '../../components/HumanityFounderNavbarLogo';
import { useNavigate } from 'react-router-dom';


const OnboardingTutorialScreen = () => {
    const [videoError, setVideoError] = useState(false);
    const navigate = useNavigate();

    // Replace this with your actual Google Drive video link
    // Format: https://drive.google.com/file/d/FILE_ID/preview
    const videoUrl = "https://drive.google.com/file/d/1tT9XngSCmt9f9AJTh7p3eDbfkR5tFVma/view?usp=sharing";

    const handleNext = () => {
        // Add your navigation logic here
        console.log('Next clicked - navigate to dashboard');
        // Example: navigate('/dashboard');
        navigate('/employee/login');
    };

    return (
        <div className="min-h-screen bg-[#FFFFFF] flex flex-col">
            {/* Header with Logo */}
            <div className="p-8">
                <HumanityFounderNavbarLogo />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center justify-center px-8 pb-16">
                {/* Title */}
                <h1 className="text-[25px] font-instrument md:text-4xl font-medium text-gray-900 text-center mb-12 ">
                    The onboarding is completed now lets give you a quick tutorial of the work portal...
                </h1>

                {/* Video Container */}
                <div className="w-full max-w-5xl mb-12">
                    <div className="relative bg-white rounded-2xl shadow-xl overflow-hidden" style={{ paddingBottom: '56.25%' }}>
                        {!videoError ? (
                            // <iframe
                            //     src={videoUrl}
                            //     className="absolute top-0 left-0 w-full h-full"
                            //     allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            //     allowFullScreen
                            //     onError={() => setVideoError(true)}
                            //     title="Onboarding Tutorial Video"
                            // />
                            <iframe src="https://drive.google.com/file/d/1tT9XngSCmt9f9AJTh7p3eDbfkR5tFVma/preview"
                                className="absolute top-0 left-0 w-full h-full"
                                allow="autoplay"
                                onError={() => setVideoError(true)}
                                title="Onboarding Tutorial Video"
                            >

                            </iframe>
                        ) : (
                            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-gray-100">
                                <div className="text-center p-8">
                                    <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <svg className="w-10 h-10 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Tutorial Video</h3>
                                    <p className="text-gray-600 mb-4">
                                        Please update the video URL in the component
                                    </p>
                                    <p className="text-sm text-gray-500 font-mono bg-gray-50 p-3 rounded">
                                        Replace: YOUR_FILE_ID
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Video Description */}
                    {/* <div className="mt-6 text-center">
                        <p className="text-gray-600">
                            Watch this quick tutorial to learn how to navigate the work portal
                        </p>
                    </div> */}
                </div>

                {/* Next Button */}
                <button
                    onClick={handleNext}
                    className="group flex items-center gap-3 px-12 py-4 bg-[#7C3AED] text-white rounded-xl hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-lg"
                >
                    Next
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            {/* Progress Indicator (Optional)
            <div className="pb-8 flex justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-300"></div>
                <div className="w-2 h-2 rounded-full bg-purple-300"></div>
                <div className="w-2 h-2 rounded-full bg-purple-600"></div>
            </div> */}
        </div>
    );
};

export default OnboardingTutorialScreen;