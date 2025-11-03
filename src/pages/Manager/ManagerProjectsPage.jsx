import React from 'react'
import ManagerSidebar from '../../components/ManagerSidebar'
import ManagerHeader from '../../components/ManagerHeader';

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
