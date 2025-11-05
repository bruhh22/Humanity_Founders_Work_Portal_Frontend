import React, { useState } from 'react'
import HumanityFounderLogo from '../../components/HumanityFounderLogo'
import HumanityFounderNavbarLogo from '../../components/HumanityFounderNavbarLogo';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import GradientProgressBar from '../../components/GradientProgressBar';
import { useAuthStore } from '../../store/useAuthStore';
import axios from 'axios';

const EmployeeLoginPage = () => {
    const [formData, setFormData] = useState({
        employeeId: "",
        password: "",
    });
    const navigate = useNavigate();
    const { login, isLoggingIn } = useAuthStore();

    const handleNext = async() => {
        // Add your login logic here
        // console.log('Login attempt:', { employeeId, password });
        login(formData);
        navigate('/employee/telegram');
        try {
            const response = await axios.post("http://localhost:5000/api/v1/employee/login",{
                id:formData.employeeId,
                password:formData.password
            },{withCredentials:true})
            console.log(response.data)
            setFormData({...formData,employeeId:""})
            setFormData({...formData,password:""})
            // login(formData);
            if(response.data.message.telegramid && response.data.message.topTrackerid){
              navigate('/employee/dashboard');
            }else{
                navigate('/employee/telegram');
            }
            
        } catch (error) {
            console.log("Error in running Api",error.message)
        }
    };

    return (
        <div className="min-h-screen bg-green">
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

                {/* Right Side - Login Form */}
                <div className="flex-1 flex items-center justify-center">
                    <div className="w-full max-w-md px-8">
                        {/* Header */}
                        <h1 className="font-instrument text-[25px] font-bold text-#000000 mb-3">
                            Sign in to Humanity Founders
                        </h1>
                        <p className="font-instrument text-gray-400 mb-12 text-[20px] whitespace-nowrap">
                            Enter employee details provided on your email ID
                        </p>

                        {/* Login Form */}
                        <div className="space-y-8">
                            {/* Employee ID Field */}
                            <div>
                                <label htmlFor="employeeId" className="font-instrument font-medium block text-gray-900 text-[20px] mb-3">
                                    Employee ID :
                                </label>
                                <input
                                    type="text"
                                    id="employeeId"
                                    value={formData.employeeId}
                                    onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-gray-900"
                                />
                            </div>

                            {/* Password Field */}
                            <div>
                                <label htmlFor="password" className="font-instrument font-medium block text-gray-900 text-[20px] mb-3">
                                    Password :
                                </label>
                                <input
                                    type="password"
                                    id="password"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    className="w-full px-4 py-4 border border-gray-300 rounded-[10px] focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent text-gray-900"
                                />
                            </div>

                            {/* Next Button */}
                            <button
                                onClick={handleNext}
                                className="w-full bg-[#664FAB] hover:bg-indigo-700 text-white text-lg font-semibold py-4 rounded-[10px] flex items-center justify-center gap-2 transition-colors mt-12"
                            >{isLoggingIn ? (
                                <>
                                    <Loader2 className='h-5 w-5 animate-spin' />
                                    Loading...
                                </>
                            ) : (
                                <>
                                    Next <ArrowRight size={20} />
                                </>
                            )}</button>
                        </div>
                        {/* <GradientProgressBar percentage={70} /> */}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EmployeeLoginPage;
