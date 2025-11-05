import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Calendar, Search } from 'lucide-react'
import ManagerSidebar from './ManagerSidebar_2';
import { fetchEmployeesListData } from '../data/mockEmployeeData';
import axios from 'axios'

// Custom styles for react-select to match the design
const customSelectStyles = {
    control: (provided, state) => ({
        ...provided,
        borderColor: state.isFocused ? '#9333ea' : '#e5e7eb',
        borderRadius: '0.5rem',
        padding: '0.5rem',
        boxShadow: state.isFocused ? '0 0 0 1px #9333ea' : 'none',
        '&:hover': {
            borderColor: '#9333ea'
        }
    }),
    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isSelected ? '#9333ea' : state.isFocused ? '#f3e8ff' : 'white',
        color: state.isSelected ? 'white' : '#111827',
        cursor: 'pointer'
    }),
    multiValue: (provided) => ({
        ...provided,
        backgroundColor: '#f3e8ff',
        borderRadius: '0.5rem'
    }),
    multiValueLabel: (provided) => ({
        ...provided,
        color: '#7c3aed',
        fontWeight: '500'
    }),
    multiValueRemove: (provided) => ({
        ...provided,
        color: '#7c3aed',
        cursor: 'pointer',
        '&:hover': {
            backgroundColor: '#e9d5ff',
            color: '#6b21a8'
        }
    })
};


const CreateProjectPage = () => {
    // State for employees list
    const [allEmployees, setAllEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    // Form state
    const [projectName, setProjectName] = useState('');
    const [projectLeader, setProjectLeader] = useState(null);
    const [startDate, setStartDate] = useState(new Date());
    const [endDate, setEndDate] = useState(null);
    const [teamMembers, setTeamMembers] = useState([]);

    // Fetch employees on component mount
    useEffect(() => {
        const loadEmployees = async () => {
            try {
                setLoading(true);
                const response = await axios.get("http://localhost:5000/api/v1/employee/getallusers", {withCredentials: true,});
                const allUsersData = response.data.message
                setAllEmployees(allUsersData);
            } catch (error) {
                console.error('Error loading employees:', error);
            } finally {
                setLoading(false);
            }
        };

        loadEmployees();
    }, []);

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        

        const response = await axios.post("http://localhost:5000/api/v1/manager/addproject",{
            title:projectName,
            projectleader:projectLeader?.value,
            startdate:startDate,
            enddate:endDate,
            employeeAlloted:teamMembers.map(member => member.value)
        },{withCredentials:true})
        console.log('Creating project:', response);

        // Add your API call here
        alert('Project created successfully!');

        // Reset form
        setProjectName('');
        setProjectLeader(null);
        setStartDate(new Date());
        setEndDate(null);
        setTeamMembers([]);
    };

    // Custom option component to show employee avatar and role
    const formatOptionLabel = ({ label, post, avatar }) => (
        <div className="flex items-center gap-3">
            {avatar && (
                <img
                    src={avatar}
                    alt={label}
                    className="w-8 h-8 rounded-full object-cover"
                />
            )}
            <div>
                <div className="font-medium text-gray-900">{label}</div>
                {post && <div className="text-sm text-gray-500">{post}</div>}
            </div>
        </div>
    );

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Sidebar */}
            <ManagerSidebar />

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto p-8">
                <div className="max-w-5xl mx-auto">
                    {/* Form Card */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
                        {/* Header */}
                        <h1 className="text-4xl font-bold text-gray-900 mb-8 pb-6 border-b border-gray-200">
                            Create a New Project
                        </h1>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>
                            {/* Section Title */}
                            <h2 className="text-2xl font-bold text-gray-900 mb-8">Project details :</h2>

                            {/* Project Name */}
                            <div className="mb-8">
                                <label className="block text-base font-medium text-gray-900 mb-3">
                                    Project Name :
                                </label>
                                <input
                                    type="text"
                                    value={projectName}
                                    onChange={(e) => setProjectName(e.target.value)}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                    placeholder="Enter project name"
                                    required
                                />
                            </div>

                            {/* Project Leader */}
                            <div className="mb-8">
                                <label className="block text-base font-medium text-gray-900 mb-3">
                                    Project leader :
                                </label>
                                <Select
                                    value={projectLeader}
                                    onChange={setProjectLeader}
                                    options={allEmployees.map(emp => ({value: emp._id,label: emp.name,avatar: emp.profilepicture,post: emp.designation}))}
                                    isLoading={loading}
                                    isClearable
                                    placeholder="Search for any employee"
                                    formatOptionLabel={formatOptionLabel}
                                    styles={customSelectStyles}
                                    className="text-base"
                                    components={{
                                        DropdownIndicator: () => (
                                            <div className="px-2">
                                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        )
                                    }}
                                />
                            </div>

                            {/* Project Duration */}
                            <div className="mb-8">
                                <label className="block text-base font-medium text-gray-900 mb-3">
                                    Project Duration
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    {/* Start Date */}
                                    <div className="relative">
                                        <DatePicker
                                            selected={startDate}
                                            onChange={(date) => setStartDate(date)}
                                            minDate={new Date()}
                                            dateFormat="dd/MM/yyyy"
                                            className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            placeholderText="Start Date"
                                            required
                                        />
                                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    </div>

                                    {/* End Date */}
                                    <div className="relative">
                                        <DatePicker
                                            selected={endDate}
                                            onChange={(date) => setEndDate(date)}
                                            minDate={startDate || new Date()}
                                            dateFormat="dd/MM/yyyy"
                                            className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                            placeholderText="End Date"
                                            required
                                        />
                                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Assign Team Members */}
                            <div className="mb-12">
                                <label className="block text-base font-medium text-gray-900 mb-3">
                                    Assign Team Members :
                                </label>
                                <Select
                                    isMulti
                                    value={teamMembers}
                                    onChange={setTeamMembers}
                                    options={allEmployees.map(emp => ({value: emp._id,label: emp.name,avatar: emp.profilepicture,post: emp.designation}))}
                                    isLoading={loading}
                                    placeholder="Search for any employee"
                                    formatOptionLabel={formatOptionLabel}
                                    styles={customSelectStyles}
                                    className="text-base"
                                    closeMenuOnSelect={false}
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="flex justify-end">
                                <button
                                    type="submit"
                                    className="px-8 py-3 bg-[#7C3AED] text-white rounded-xl hover:bg-purple-700 transition-colors font-semibold text-base shadow-lg hover:shadow-xl"
                                >
                                    Create New Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateProjectPage;