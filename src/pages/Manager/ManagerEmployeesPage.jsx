
import React, { useState, useEffect } from 'react';
import { Search, Plus, ChevronDown, ChevronRight } from 'lucide-react';
import ManagerSidebar from '../../components/ManagerSidebar_2';
import ManagerEmployeeProfile from '../../components/ManagerEmployeeProfile';
import { fetchEmployeesListData } from '../../data/mockEmployeeData';
import { AddEmployeeModal } from '../../components/AddEmployeeButton';
import axios from 'axios'

// Main ManagerEmployeesPage Component
const ManagerEmployeesPage = () => {
    const [employeesList, setEmployeesList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);


    useEffect(() => {
        const loadEmployees = async () => {
            try {
                setLoading(true);
                 const response = await axios.get("http://localhost:5000/api/v1/employee/getallusers", {withCredentials: true,});
                const allUsersData = response.data.message
                setEmployeesList(allUsersData);
                if (allUsersData.length > 0) {
                    setSelectedEmployeeId(allUsersData[0].id);
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadEmployees();
    }, []);

    const filteredEmployees = employeesList.filter((employee) =>
        employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        employee.post.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="flex h-screen bg-[#F8FAFC]">
            {/* Column 1: Sidebar */}
            <ManagerSidebar />

            {/* Column 2: Employee List */}
            <div className=" flex-1 ml-64 bg-gray-50  flex flex-col">
                {/* Header */}
                <div className="p-6 bg-[#F8FAFC] ">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">Employees</h1>
                            <p className="text-gray-500 text-sm mt-1">Manage and view details for all employees</p>
                        </div>
                        <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-[#7C3AED] text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                            <Plus size={20} />
                            Add Employee
                        </button>
                    </div>
                </div>
                <div className='grid grid-cols-2 items-start'>
                    <div className="flex justify-center items-center w-full m-5">

                        <div className='w-[600px] align-center'>
                            {/* Search Bar */}
                            <div className="ml-5 relative mb-4">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    placeholder="Search Employees"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                                />
                            </div>

                            {/* Filters */}
                            <div className="flex ml-5 gap-3">
                                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                                    Role
                                    <ChevronDown size={16} />
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium text-gray-700">
                                    Sort By
                                    <ChevronDown size={16} />
                                </button>
                            </div>


                            {/* Employee List */}
                            <div className="flex-1 overflow-y-auto p-4">
                                {loading ? (
                                    <div className="flex items-center justify-center h-full">
                                        <div className="text-center">
                                            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-600 mx-auto mb-3"></div>
                                            <p className="text-gray-600 text-sm">Loading employees...</p>
                                        </div>
                                    </div>
                                ) : error ? (
                                    <div className="text-center p-4">
                                        <p className="text-red-600 font-semibold">Error loading employees</p>
                                        <p className="text-gray-600 text-sm">{error}</p>
                                    </div>
                                ) : filteredEmployees.length === 0 ? (
                                    <div className="text-center p-4">
                                        <p className="text-gray-500">No employees found</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {filteredEmployees.map((employee) => (
                                            <button
                                                key={employee._id}
                                                onClick={() => setSelectedEmployeeId(employee._id)}
                                                className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${selectedEmployeeId === employee._id
                                                    ? 'bg-purple-100 border-2 border-purple-500'
                                                    : 'bg-white border border-gray-200 hover:border-purple-300'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={employee.profilepicture}
                                                        alt={employee.name}
                                                        className="w-12 h-12 rounded-full object-cover"
                                                    />
                                                    <div className="text-left">
                                                        <h3 className="font-semibold text-gray-900">{employee.name}</h3>
                                                        <p className="text-sm text-gray-500">{employee.designation}</p>
                                                    </div>
                                                </div>
                                                <ChevronRight className="text-gray-400" size={20} />
                                            </button>
                                        ))}
                                    </div>
                                )}

                            </div>

                        </div>
                    </div>

                    {/* employee profile */}
                    <div className="flex-1 bg-gray-50 mr-10 flex max-w-[864px] justify-center items-start overflow-y-auto">

                        {selectedEmployeeId ? (
                            <ManagerEmployeeProfile employeeId={selectedEmployeeId} />
                        ) : (
                            <div className="flex items-center justify-center h-full">
                                <p className="text-gray-500">Select an employee to view details</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Column 3: Employee Profile */}
            {/* <div className="flex-1 bg-white overflow-hidden"> */}
            {/* <div className="flex-1 bg-gray-50 flex justify-center items-start overflow-y-auto">

                {selectedEmployeeId ? (
                    <ManagerEmployeeProfile employeeId={selectedEmployeeId} />
                ) : (
                    <div className="flex items-center justify-center h-full">
                        <p className="text-gray-500">Select an employee to view details</p>
                    </div>
                )}
            </div> */}
            <AddEmployeeModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default ManagerEmployeesPage