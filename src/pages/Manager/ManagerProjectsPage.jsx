import React from 'react'
import ManagerHeader from '../../components/ManagerHeader';
import ManagerSidebar from '../../components/ManagerSidebar_2';

const ManagerProjectsPage = () => {
    return (
        <div className="flex min-h-screen" style={{ backgroundColor: '#ede7f6' }}>
            <ManagerSidebar activeItem="Projects" />

            <div className="flex-1 p-8">
                <ManagerHeader />

            </div>
        </div>
    )
}

export default ManagerProjectsPage;
