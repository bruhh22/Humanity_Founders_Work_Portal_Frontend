import React, { useState, useEffect } from 'react';
import { PlusCircle, AlertCircle, Plus } from 'lucide-react';
import ManagerSidebar from '../../components/ManagerSidebar_2';
import { fetchRedFlagsData, fetchNewlyHiredData } from '../../data/mockEmployeeData';
import { useNavigate } from 'react-router-dom';
import axios from "axios"

// Red Flag Card Component
// const RedFlagCard = ({ employee }) => {
//     return (
//         <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
//             <div className="flex items-start gap-4 mb-4">
//                 <img
//                     src={employee.profilePictureUrl}
//                     alt={employee.name}
//                     className="w-16 h-16 rounded-full object-cover flex-shrink-0"
//                 />
//                 <div className="flex-1">
//                     <div className="flex items-start justify-between">
//                         <div>
//                             <h3 className="font-semibold text-gray-900">{employee.name}</h3>
//                             <p className="text-sm text-gray-600">{employee.designation}</p>
//                         </div>
//                         <AlertCircle className="text-red-500" size={24} />
//                     </div>
//                 </div>
//             </div>

//             <div className="mb-4">
//                 <p className="text-sm text-gray-700">
//                     <span className="font-medium text-gray-900">Reason: </span>
//                     {employee.warning}
//                 </p>
//             </div>

//             <button className="w-full py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-900 font-medium rounded-lg transition-colors">
//                 View Details
//             </button>
//         </div>
//     );
// };

const RedFlagCard = ({ employee }) => {
    return (
        <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Profile Image with Alert Badge */}
                    <div className="relative">
                        <div className="w-20 h-20 rounded-full bg-gray-300 flex-shrink-0">
                            <img
                                src={employee.profilepicture}
                                className="w-20 h-20 rounded-full object-cover flex-shrink-0"
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                            <span className="text-white text-lg font-bold">!</span>
                        </div>
                    </div>

                    {/* Employee Info */}
                    <div>
                        <h3 className="text-[20px] font-semibold text-[#000000] mb-1">
                            {employee.name}
                        </h3>
                        <p className="text-[17px] text-[#898989] mb-2">
                            {employee.designation}
                        </p>
                        <p className="text-[15px] text-[#D0021B]">
                            <span className="font-medium">Reason:</span> {employee.redflagReason}
                        </p>
                    </div>
                </div>

                {/* View Details Button */}
                <button className="px-8 py-3 ml-5 border-2 border-gray-300 text-[#404040] font-medium rounded-lg hover:bg-gray-50 transition-colors text-[17px] whitespace-nowrap">
                    View Details
                </button>
            </div>
        </div>
    );
};


// Newly Hired Card Component
const NewlyHiredCard = ({ employee }) => {
    return (
        // <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
        //     <div className="flex items-start gap-4 mb-4">
        //         <img
        //             src={employee.profilePictureUrl}
        //             alt={employee.name}
        //             className="w-16 h-16 rounded-full object-cover flex-shrink-0"
        //         />
        //         <div className="flex-1">
        //             <h3 className="font-semibold text-gray-900">{employee.name}</h3>
        //             <p className="text-sm text-gray-600">{employee.designation}</p>
        //         </div>
        //     </div>

        //     <div className="mb-4">
        //         <p className="text-sm text-gray-700">
        //             <span className="font-medium text-gray-900">Start Date: </span>
        //             {employee.joiningDate}
        //         </p>
        //     </div>

        //     <button className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">
        //         View Profile
        //     </button>
        // </div>
        <div className="bg-white rounded-2xl m-4 p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-6 mb-6">
                {/* Profile Image */}
                <img
                    src={employee.profilepicture || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'}
                    alt={employee.name}
                    className="w-28 h-28 rounded-full object-cover flex-shrink-0"
                />

                {/* Employee Info */}
                <div className="flex-1">
                    <h3 className="text-[20px] font-semibold text-[#000000] mb-2">
                        {employee.name}
                    </h3>
                    <p className="text-[17px] text-[#898989] mb-2">
                        {employee.designation}
                    </p>
                    <p className="text-[15px] text-[#C3C3C3]">
                        <span className="font-normal">Start Date:</span> { new Date(employee.createdAt).toLocaleDateString("en-IN", {day: "2-digit",month: "short",year: "numeric"})}
                    </p>
                </div>
            </div>

            {/* View Profile Button */}
            <button className="w-full py-4 px-4 bg-purple-100 hover:bg-purple-200 text-[#6300EB] font-semibold rounded-xl transition-colors text-[18px">
                View Profile
            </button>
        </div>
    );
};

// Main Manager Dashboard Component
const ManagerDashboard = () => {
    // Red Flags State
    const [redFlagsData, setRedFlagsData] = useState([]);
    const [redFlagsLoading, setRedFlagsLoading] = useState(true);
    const [redFlagsError, setRedFlagsError] = useState(null);

    // Newly Hired State
    const [newlyHiredData, setNewlyHiredData] = useState([]);
    const [newlyHiredLoading, setNewlyHiredLoading] = useState(true);
    const [newlyHiredError, setNewlyHiredError] = useState(null);

    const navigate = useNavigate();

    // Fetch Red Flags Data
    useEffect(() => {
        const loadRedFlags = async () => {
            try {
                setRedFlagsLoading(true);
                setRedFlagsError(null);
                const response = await axios.get("http://localhost:5000/api/v1/manager/redflag")
                // console.log(response.data.message)
                setRedFlagsData(response.data.message);
            } catch (error) {
                setRedFlagsError(error.message || 'Failed to load red flags data');
            } finally {
                setRedFlagsLoading(false);
            }
        };

        loadRedFlags();
    }, []);

    // Fetch Newly Hired Data
    useEffect(() => {
        const loadNewlyHired = async () => {
            try {
                setNewlyHiredLoading(true);
                setNewlyHiredError(null);
               const response = await axios.get("http://localhost:5000/api/v1/manager/categorywiseemployee")
                console.log(response.data.message)
                setNewlyHiredData(response.data.message);
            } catch (error) {
                setNewlyHiredError(error.message || 'Failed to load newly hired data');
            } finally {
                setNewlyHiredLoading(false);
            }
        };

        loadNewlyHired();
    }, []);

    return (
        <div className="flex min-h-screen bg-[#F8FAFC]">

            <ManagerSidebar activeItem="Dashboard" />

            {/* Main Content Area */}
            <div className="flex-1 ml-64 p-8">
                {/* Welcome Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Welcome, Aishwarya!
                    </h1>
                    <p className="text-gray-600">
                        Here's what's happening with your team today
                    </p>
                </div>

                {/* Start Project Card */}
                {/* <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 mb-8 text-white shadow-lg">
                    <div className="flex items-center justify-between">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                                <PlusCircle size={32} />
                                <h2 className="text-2xl font-bold">Start a New Project</h2>
                            </div>
                            <p className="text-indigo-100 mb-4">
                                Create and manage your projects efficiently
                            </p>
                            <button className="px-6 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors shadow-md">
                                Create New Project
                            </button>
                        </div>
                    </div>
                </div> */}

                <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100  w-full">
                    <div className="flex flex-col items-center text-center">
                        {/* Plus Icon Circle */}
                        <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-8">
                            <Plus className="text-purple-600" size={48} strokeWidth={2.5} />
                        </div>

                        {/* Heading */}
                        <h2 className="text-[25px] font-bold text-gray-900 mb-4">
                            Start a New Project
                        </h2>

                        {/* Subtext */}
                        <p className="text-[20px] text-gray-400 mb-8">
                            Get your new project up and running in a few clicks
                        </p>

                        {/* CTA Button */}
                        <button
                            className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-colors shadow-lg shadow-purple-200 text-lg"
                            onClick={() => navigate('/manager/create-project')}
                        >
                            Create New Project
                        </button>
                    </div>
                </div>
                <div className='grid grid-cols-2 mt-10'>
                    {/* Red Flags Section */}
                    <section className="">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">
                            Red Flags : Team Members Needing Attention
                        </h2>

                        {redFlagsLoading ? (
                            <div className="text-center py-16">
                                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
                                <p className="text-gray-600 mt-4 font-medium">Loading Red Flags...</p>
                            </div>
                        ) : redFlagsError ? (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                                <p className="text-red-600 font-medium">{redFlagsError}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    Retry
                                </button>
                            </div>
                        ) : redFlagsData.length === 0 ? (
                            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                                <p className="text-gray-500">No red flags at the moment. Great job! 🎉</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {redFlagsData.slice(0, 6).map((employee) => (
                                    <RedFlagCard key={employee.id} employee={employee} />
                                ))}
                            </div>
                        )}
                    </section>

                    {/* Newly Hired Section */}
                    <section className='ml-20'>
                        <h2 className="text-2xl ml-7  font-bold text-gray-900 mb-6">
                            Newly Hired Team Members
                        </h2>

                        {newlyHiredLoading ? (
                            <div className="text-center py-16">
                                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
                                <p className="text-gray-600 mt-4 font-medium">Loading New Hires...</p>
                            </div>
                        ) : newlyHiredError ? (
                            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                                <p className="text-red-600 font-medium">{newlyHiredError}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                                >
                                    Retry
                                </button>
                            </div>
                        ) : newlyHiredData.length === 0 ? (
                            <div className="bg-white rounded-lg p-8 text-center shadow-sm">
                                <p className="text-gray-500">No new hires at the moment.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {newlyHiredData.map((employee) => (
                                    <NewlyHiredCard key={employee.id} employee={employee} />
                                ))}
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ManagerDashboard;