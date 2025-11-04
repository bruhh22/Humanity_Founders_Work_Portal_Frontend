import React from 'react';
import { ArrowRight } from 'lucide-react';
import HumanityFounderNavbarLogo from '../../components/HumanityFounderNavbarLogo';
import HumanityFounderLogo from '../../components/HumanityFounderLogo';
import { useNavigate } from 'react-router-dom';

const OnboardingWelcomePage = () => {
    const navigate = useNavigate();
    const handleNext = () => {
        // Add your navigation logic here
        console.log('Next clicked - navigate to next onboarding step');
        // Example: navigate('/onboarding/step-2');
        navigate('/employee/onboarding');
    };

    return (
        <div className="  min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-gray-50 flex items-center justify-center p-4 relative">
            {/* Top-Left Logo */}
            <div className="absolute top-8 left-8">
                <HumanityFounderNavbarLogo />
            </div>

            {/* Centered Card */}
            <div className="relative">
                {/* Background decorative circles - creating depth effect */}
                <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-200/20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl"></div>

                {/* Main Card */}
                <div className="relative bg-white rounded-3xl shadow-2xl p-12 mt-10 mb-10  w-[700px] border border-gray-100">
                    {/* Title */}
                    <h1 className="text-4xl font-bold text-gray-900 text-center mb-4">
                        Welcome to Humanity Founders!
                    </h1>

                    {/* Subtitle */}
                    <p className="text-gray-600 text-center mb-10 leading-relaxed">
                        Now you need to complete a few onboarding steps according to the instructions provided to login into the work portal of Humanity founders.
                    </p>

                    {/* Logo Section with decorative background */}
                    <div className="relative my-12 flex items-center justify-center">
                        {/* Decorative circles behind logo */}
                        {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="w-64 h-64 bg-purple-100/60 rounded-full blur-2xl"></div>
                        </div>
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="w-48 h-48 bg-purple-200/40 rounded-full blur-xl"></div>
                        </div> */}

                        {/* Logo Component */}
                        <div className="relative z-10">
                            <HumanityFounderLogo />
                        </div>
                    </div>

                    {/* Footer text */}
                    <p className="text-gray-600 text-center mb-8 text-sm">
                        Follow all the instructions carefully and complete the onboarding steps.
                    </p>

                    {/* Next Button */}
                    <button
                        onClick={handleNext}
                        className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#7C3AED] text-white rounded-xl hover:bg-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl font-semibold text-lg group"
                    >
                        Next
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OnboardingWelcomePage;