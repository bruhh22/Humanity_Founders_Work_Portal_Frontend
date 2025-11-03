import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, FileText, Settings, Folder, Calendar, LayoutDashboard } from 'lucide-react';
import HumanityFounderNavbarLogo from './HumanityFounderNavbarLogo';

const EmployeeSidebar = ({
    userData = {
        name: "Aishwarya Gupta",
        designation: "UI/UX Designer",
        profilePictureUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1W8qJn4Eqpwi3dsUjRi2HqDnAnbAh_wp3Ug&s"
    }
}) => {
    const navigationLinks = [
        { path: '/employee/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/employee/projects', label: 'Projects', icon: Folder },
        { path: '/employee/calendar', label: 'Calendar', icon: Calendar }
    ];

    return (
        <div className="fixed left-0 top-0 w-64 h-screen bg-white border-r border-gray-200 flex flex-col">
            {/* Logo Section */}
            <div className="p-6 border-b border-gray-100">
                <HumanityFounderNavbarLogo />
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 px-4 py-6 space-y-2">
                {navigationLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                    ? 'bg-purple-100 text-indigo-700 font-semibold shadow-sm'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon
                                        size={20}
                                        className={isActive ? 'text-indigo-600' : 'text-gray-500'}
                                    />
                                    <span>{link.label}</span>
                                </>
                            )}
                        </NavLink>
                    );
                })}
            </nav>

            {/* Bottom Section - Settings + Profile */}
            <div className="border-t border-gray-100">
                {/* Settings Link */}
                <div className="px-4 py-4">
                    <NavLink
                        to="/settings"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${isActive
                                ? 'bg-purple-100 text-indigo-700 font-semibold shadow-sm'
                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <Settings
                                    size={20}
                                    className={isActive ? 'text-indigo-600' : 'text-gray-500'}
                                />
                                <span>Settings</span>
                            </>
                        )}
                    </NavLink>
                </div>

                {/* User Profile Section */}
                <div className="px-4 py-4 bg-gray-50">
                    <div className="flex items-center gap-3">
                        <img
                            src={userData.profilePictureUrl}
                            alt={userData.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">
                                {userData.name}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                                {userData.designation}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeSidebar;