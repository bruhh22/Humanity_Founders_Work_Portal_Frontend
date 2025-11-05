import { ArrowRight, Upload } from 'lucide-react';
import React, { useState } from 'react'
import HumanityFounderNavbarLogo from '../../components/HumanityFounderNavbarLogo';
import HumanityFounderLogo from '../../components/HumanityFounderLogo';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';


const TopTrackerConnectPage = () => {
    const [toptrackerId, setToptrackerId] = useState('');
    const [screenshot, setScreenshot] = useState(null);
    const [fileName, setFileName] = useState('');
    const navigate = useNavigate()

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check if file is JPG or PNG
            if (file.type === 'image/jpeg' || file.type === 'image/png') {
                setScreenshot(file);
                setFileName(file.name);
            } else {
                alert('Please upload only JPG/PNG format');
            }
        }
    };

    const handleNext = async() => {
        // Add your logic here
       
        navigate('/employee/dashboard');

        try {
             const formData = new FormData()
             formData.append("toptrackerid",toptrackerId)
             formData.append("toptrackersnap",screenshot)
             const response = await axios.put("http://localhost:5000/api/v1/employee/updatedetails",formData,{withCredentials:true})
             console.log(response)
            console.log('Form data:', { toptrackerId, screenshot });
            setToptrackerId("")
            setScreenshot("")
            setFileName(null)
            navigate("/employee/dashboard")
        } catch (error) {
            console.log("Something Went Wrong",error.message)
        }
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <div className="px-8 py-6">
                <HumanityFounderNavbarLogo />
            </div>

            {/* Main Content - Two Column Layout */}
            <div className="flex items-center justify-between px-16 py-8">
                {/* Left Side - Logo */}
                <div className="flex-1 flex items-center justify-center">
                    <HumanityFounderLogo />
                </div>

                {/* Right Side - Form */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-md px-8">
                        {/* Header */}
                        <h1 className="font-instrument text-[25px] font-bold text-gray-900 mb-3">
                            Connect TopTracker
                        </h1>
                        <p className="font-instrument text-[20px] text-gray-400 mb-12">
                            Connect TopTracker to the Work Portal
                        </p>

                        {/* Form */}
                        <div className="space-y-8">
                            {/* Email ID Field */}
                            <div>
                                <label htmlFor="emailId" className="font-instrument text-[20px] font-medium block text-gray-900 mb-3">
                                    Top Tracker ID :
                                </label>
                                <input
                                    type="email"
                                    id="emailId"
                                    value={toptrackerId}
                                    onChange={(e) => setToptrackerId(e.target.value)}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-gray-900"
                                />
                            </div>

                            {/* Attach Screenshot Field */}
                            <div>
                                <label htmlFor="screenshot" className=" font-instrument text-[20px] font-medium block text-gray-900 mb-3">
                                    Attach screenshot :
                                </label>
                                <div className="relative">
                                    <input
                                        type="file"
                                        id="screenshot"
                                        accept=".jpg,.jpeg,.png"
                                        onChange={handleFileUpload}
                                        className="hidden"
                                    />
                                    <label
                                        htmlFor="screenshot"
                                        className="w-full px-4 py-4 border border-gray-300 rounded-[10px] flex items-center justify-between cursor-pointer hover:border-indigo-400 transition-colors bg-white"
                                    >
                                        <span className={fileName ? "text-gray-900" : "text-gray-400"}>
                                            {fileName || ""}
                                        </span>
                                        <Upload className="text-gray-400" size={20} />
                                    </label>
                                </div>
                                <p className="text-gray-400 text-sm mt-2">JPG/PNG format only</p>
                            </div>

                            {/* Next Button */}
                            <button
                                onClick={handleNext}
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold py-4 rounded-[10px] flex items-center justify-center gap-2 transition-colors mt-12"
                            >
                                Next
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TopTrackerConnectPage
