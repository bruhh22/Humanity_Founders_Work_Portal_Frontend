import React, { useState } from 'react';
import { Home, Users, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ManagerSidebar = ({ activeItem = 'Home' }) => {
    const [active, setActive] = useState(activeItem);
    const navigate = useNavigate();

    const menuItems = [
        { id: 'Home', icon: Home, label: 'Home', path: '/manager/home' },
        { id: 'Employees', icon: Users, label: 'Employees', path: '/manager/employees' },
        { id: 'Projects', icon: FileText, label: 'Projects', path: '/manager/projects' },
    ];

    const handleClick = (item) => {
        setActive(item.id);
        navigate(item.path);
    }

    return (
        <div className="w-32 min-h-screen bg-indigo-50 flex flex-col items-center py-8 px-4 mx-5 my-5 rounded-2xl">
            {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = active === item.id;

                return (
                    <button
                        key={item.id}
                        onClick={() => handleClick(item)}
                        className={`
              w-24 h-24 rounded-2xl flex flex-col items-center justify-center gap-2 mb-6 transition-all
              ${isActive
                                ? 'bg-white shadow-md rounded-full'
                                : 'bg-transparent hover:bg-white/50'
                            }
            `}
                    >
                        <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center
              ${isActive ? 'bg-indigo-600' : 'bg-indigo-400'}
            `}>
                            <Icon className="text-white" size={24} />
                        </div>
                        <span className={`
              text-sm font-medium
              ${isActive ? 'text-indigo-900' : 'text-indigo-600'}
            `}>
                            {item.label}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};

export default ManagerSidebar;