import React, { useState, useEffect } from 'react';
import ManagerSidebar from '../../components/ManagerSidebar';
import { fetchEmployeesListData } from '../../data/mockEmployeeData';
import ManagerHeader from '../../components/ManagerHeader';



const ManagerEmployeesPage = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

    useEffect(() => {
        const loadEmployees = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchEmployeesListData();
                setEmployees(data);
            } catch (err) {
                setError(err.message || 'Failed to load employees data');
            } finally {
                setLoading(false);
            }
        };

        loadEmployees();
    }, []);

    const handleSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });

        const sortedEmployees = [...employees].sort((a, b) => {
            if (a[key] < b[key]) return direction === 'asc' ? -1 : 1;
            if (a[key] > b[key]) return direction === 'asc' ? 1 : -1;
            return 0;
        });
        setEmployees(sortedEmployees);
    };

    const getStatusColor = (status) => {
        return status === 'Active'
            ? 'bg-green-100 text-green-700'
            : 'bg-gray-200 text-gray-700';
    };

    const getVerificationColor = (status) => {
        return status === 'Verified'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-orange-100 text-orange-700';
    };

    return (
        <div className="flex min-h-screen" style={{ backgroundColor: '#ede7f6' }}>
            <ManagerSidebar activeItem="Employees" />

            <div className="flex-1 p-8">
                <ManagerHeader />

                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    {loading ? (
                        <div className="text-center py-24">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
                            <p className="text-indigo-600 mt-4 font-medium">Loading Employees...</p>
                        </div>
                    ) : error ? (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-8 m-8 text-center">
                            <p className="text-red-600 font-medium">{error}</p>
                            <button
                                onClick={() => window.location.reload()}
                                className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                            >
                                Retry
                            </button>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-indigo-50">
                                        <th
                                            onClick={() => handleSort('name')}
                                            className="px-6 py-4 text-left cursor-pointer hover:bg-indigo-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-indigo-700 font-semibold">Employee name</span>
                                                {sortConfig.key === 'name' && (
                                                    <span className="text-indigo-500 text-xs">
                                                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                    </span>
                                                )}
                                            </div>
                                        </th>
                                        <th
                                            onClick={() => handleSort('employeeId')}
                                            className="px-6 py-4 text-left cursor-pointer hover:bg-indigo-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-600 font-medium">Employee ID</span>
                                                {sortConfig.key === 'employeeId' && (
                                                    <span className="text-indigo-500 text-xs">
                                                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                    </span>
                                                )}
                                            </div>
                                        </th>
                                        <th
                                            onClick={() => handleSort('post')}
                                            className="px-6 py-4 text-left cursor-pointer hover:bg-indigo-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-600 font-medium">Post</span>
                                                {sortConfig.key === 'post' && (
                                                    <span className="text-indigo-500 text-xs">
                                                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                    </span>
                                                )}
                                            </div>
                                        </th>
                                        <th
                                            onClick={() => handleSort('verificationStatus')}
                                            className="px-6 py-4 text-left cursor-pointer hover:bg-indigo-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-600 font-medium">Verification status</span>
                                                {sortConfig.key === 'verificationStatus' && (
                                                    <span className="text-indigo-500 text-xs">
                                                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                    </span>
                                                )}
                                            </div>
                                        </th>
                                        <th
                                            onClick={() => handleSort('status')}
                                            className="px-6 py-4 text-left cursor-pointer hover:bg-indigo-100 transition-colors"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-gray-600 font-medium">Status</span>
                                                {sortConfig.key === 'status' && (
                                                    <span className="text-indigo-500 text-xs">
                                                        {sortConfig.direction === 'asc' ? '↑' : '↓'}
                                                    </span>
                                                )}
                                            </div>
                                        </th>
                                        <th className="px-6 py-4 text-left">
                                            <span className="text-gray-600 font-medium">Updates</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {employees.map((employee, index) => (
                                        <tr
                                            key={employee.id}
                                            className={`border-t border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'
                                                }`}
                                        >
                                            <td className="px-6 py-4">
                                                <span className="font-medium text-gray-900">{employee.name}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-gray-600">{employee.employeeId}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-gray-600">{employee.post}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getVerificationColor(employee.verificationStatus)}`}>
                                                    {employee.verificationStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                                                    {employee.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-gray-400">{employee.updates}</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ManagerEmployeesPage;