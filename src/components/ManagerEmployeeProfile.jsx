import React, { useState, useEffect } from 'react';
import { Calendar, Mail } from 'lucide-react';
import { fetchEmployeeProfileData } from '../data/mockEmployeeData';

// Mock API function - Add this to your mockEmployeeData.js file


// ProjectsTab Component
const ProjectsTab = ({ projects }) => {
    return (
        <div className="space-y-6 mt-6">
            {projects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-2xl p-6 bg-white">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">{project.title}</h3>
                            <p className="text-gray-500 mt-1">{project.subtitle}</p>
                        </div>
                        <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                            {project.status}
                        </span>
                    </div>
                    <div className="flex items-center justify-end mb-2">
                        <span className="text-sm font-semibold text-gray-900">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                        <div
                            className="bg-[#7C3AED] h-3 rounded-full transition-all duration-300"
                            style={{ width: `${project.progress}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};

// TopTrackerTab Component
const TopTrackerTab = ({ logs }) => {
    return (
        <div className="space-y-4 mt-6">
            {logs.map((log) => (
                <div
                    key={log.id}
                    className={`rounded-2xl p-6 ${log.highlighted
                        ? 'border-2 border-purple-400 bg-purple-50'
                        : 'border border-gray-200 bg-white'
                        }`}
                >
                    <h3 className="text-base font-bold text-gray-900 mb-2">{log.projectName}</h3>
                    <p className="mb-4">
                        <span className="text-gray-500">Time tracked : </span>
                        <span className="text-purple-600 font-semibold">{log.timeTracked}</span>
                    </p>
                    <div className="flex gap-8 text-sm">
                        <div>
                            <span className="text-gray-500">Screenshots : </span>
                            <span className="text-purple-600 font-semibold">{log.screenshots}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Mouse clicks : </span>
                            <span className="text-purple-600 font-semibold">{log.mouseClicks}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">keyboard hits : </span>
                            <span className="text-purple-600 font-semibold">{log.keyboardHits}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

// UpdatesTab Component
const UpdatesTab = ({ updates }) => {
    const weekDays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
    const firstDayOffset = 2; // Starting from Tuesday

    return (
        <div className="mt-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-3">
                {/* Weekday headers */}
                <div className="grid grid-cols-7 gap-2 mb-1">
                    {weekDays.map((day, index) => (
                        <div
                            key={day}
                            className={`text-center py-3 text-sm rounded-lg bg-[#F5F5F5] font-medium ${index === 0 ? 'text-purple-600' : 'text-gray-500'
                                }`}
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar grid */}
                <div className="grid grid-cols-7 gap-0  rounded-lg overflow-hidden">
                    {/* Empty cells before month starts */}
                    {Array.from({ length: firstDayOffset }).map((_, i) => (
                        <div key={`empty-${i}`} className="aspect-square" />
                    ))}

                    {/* Calendar days */}
                    {updates.calendar.days.map((day) => (
                        <div
                            key={day}
                            className={`aspect-square flex items-center justify-center text-base m-1 border border-gray-300 ${day === updates.calendar.selectedDate
                                ? 'bg-purple-100 border-2 border-purple-600 rounded-lg text-purple-600 font-semibold'
                                : 'text-gray-600 hover:bg-gray-50 rounded-lg'
                                }`}
                        >
                            {day < 10 ? `0${day}` : day}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// GalleryTab Component
const GalleryTab = ({ images }) => {
    return (
        <div className="mt-6 grid grid-cols-3 gap-4">
            {images.map((imageUrl, index) => (
                <div
                    key={index}
                    className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
                >
                    <img
                        src={imageUrl}
                        alt={`Gallery ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                </div>
            ))}
        </div>
    );
};

// PersonalDetailsTab Component
const PersonalDetailsTab = ({ details }) => {
    return (
        <div className="mt-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                    {Object.entries(details).map(([key, value]) => (
                        <div key={key} className="flex flex-col">
                            <span className="text-sm text-gray-500 mb-2">{key}</span>
                            <span className="text-base font-medium text-gray-900">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Main EmployeeProfile Component
const ManagerEmployeeProfile = ({ employeeId = 'EMP001' }) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [employeeData, setEmployeeData] = useState(null);
    const [activeTab, setActiveTab] = useState('Projects');

    const tabs = ['Projects', 'TopTracker', 'Updates', 'Gallery', 'Personal Details'];

    useEffect(() => {
        const loadEmployeeData = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchEmployeeProfileData(employeeId);
                setEmployeeData(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadEmployeeData();
    }, [employeeId]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading employee profile...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center bg-white p-8 rounded-2xl border border-red-200">
                    <p className="text-red-600 font-semibold mb-2">Error loading profile</p>
                    <p className="text-gray-600">{error}</p>
                </div>
            </div>
        );
    }

    if (!employeeData) return null;

    return (
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm w-[700px]  mx-auto  p-6">

            {/*  <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-6">*/}
            {/* <div className="max-w-5xl mx-auto"> */}
            {/* <div className="w-full max-w-7xl"> */}

            {/* Profile Header */}
            <div className="bg-white rounded-3xl p-4 mb-4 shadow-sm">
                <div className="flex items-start gap-6">
                    <img
                        src={employeeData.profilePictureUrl}
                        alt={employeeData.name}
                        className="w-24 h-24 rounded-full object-cover"
                    />
                    <div className="flex-1">
                        <h1 className="text-xl font-bold text-gray-900 mb-2">{employeeData.name}</h1>
                        <p className="text-lg text-gray-500 mb-6">{employeeData.designation}</p>
                        <div className="flex gap-3">
                            <button className="flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white rounded-lg hover:bg-[#5A31A0] transition-colors font-medium">
                                <Calendar size={20} />
                                Schedule Task
                            </button>
                            <button className="flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white rounded-lg hover:bg-[#5A31A0] transition-colors font-medium">
                                <Mail size={20} />
                                Send email
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="bg-white rounded-t-3xl border-b border-gray-200">
                <div className="flex gap-8 px-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-6 text-base font-medium transition-colors relative ${activeTab === tab
                                ? 'text-[#7C3AED]'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7C3AED]" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-3xl shadow-sm">
                {activeTab === 'Projects' && <ProjectsTab projects={employeeData.projects} />}
                {activeTab === 'TopTracker' && <TopTrackerTab logs={employeeData.topTrackerLogs} />}
                {activeTab === 'Updates' && <UpdatesTab updates={employeeData.updates} />}
                {activeTab === 'Gallery' && <GalleryTab images={employeeData.galleryImages} />}
                {activeTab === 'Personal Details' && (
                    <PersonalDetailsTab details={employeeData.personalDetails} />
                )}
            </div>
        </div>


    );
};

export default ManagerEmployeeProfile;