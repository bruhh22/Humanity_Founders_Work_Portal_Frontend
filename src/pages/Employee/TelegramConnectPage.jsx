import React, { useState } from 'react'
import HumanityFounderNavbarLogo from '../../components/HumanityFounderNavbarLogo';
import HumanityFounderLogo from '../../components/HumanityFounderLogo';
import { ArrowRight, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const TelegramConnectPage = () => {
    const [telegramId, setTelegramId] = useState('');
    const [inputField2, setInputField2] = useState('');
    const [screenshot, setScreenshot] = useState(null);
    const [fileName, setFileName] = useState('');
    const navigate = useNavigate();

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
       try {
         const formData = new FormData()
         formData.append("telegramid",telegramId)
         formData.append("phonenumber",inputField2)
         formData.append("telegramsnap",screenshot)
         const response = await axios.put("http://localhost:5000/api/v1/employee/updatedetails",formData,{withCredentials:true})
         console.log(response)
         console.log('Form data:', { telegramId, inputField2, screenshot });
         setTelegramId("")
         setInputField2("")
         setScreenshot("")
         setFileName(null)
         navigate('/employee/toptracker');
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
                            Connect your Telegram account
                        </h1>
                        <p className=" text-gray-400 mb-12 font-instrument text-[20px] whitespace-nowrap">
                            Enter telegram account details to connect the portal
                        </p>

                        {/* Form */}
                        <div className="space-y-8">
                            {/* Telegram ID Field */}
                            <div>
                                <label htmlFor="telegramId" className="block text-[#4C4C4C]  mb-3 font-instrument text-[20px] font-medium">
                                    Telegram ID :
                                </label>
                                <input
                                    type="text"
                                    id="telegramId"
                                    value={telegramId}
                                    onChange={(e) => setTelegramId(e.target.value)}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-gray-900"
                                />
                            </div>

                            {/* Input Field 2 */}
                            <div>
                                <label htmlFor="inputField2" className=" font-instrument text-[20px] font-medium block text-[#4C4C4C] mb-3">
                                    Phone Number :
                                </label>
                                <input
                                    type="text"
                                    id="inputField2"
                                    value={inputField2}
                                    onChange={(e) => setInputField2(e.target.value)}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-gray-900"
                                />
                            </div>

                            {/* Attach Screenshot Field */}
                            <div>
                                <label htmlFor="screenshot" className="block text-[#4C4C4C] mb-3 font-instrument text-[20px] font-medium">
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

export default TelegramConnectPage