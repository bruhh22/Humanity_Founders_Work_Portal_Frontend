import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';

// Reusable Status Dropdown Component
const StatusDropdown = ({ value, onChange, className = '' }) => {
    const [isOpen, setIsOpen] = useState(false);

    const statusOptions = [
        { value: 'paid', label: 'Active and Paid', color: 'text-green-600' },
        { value: 'unpaid', label: 'Active and Unpaid', color: 'text-red-600' },
        { value: 'onboarding', label: 'Onboarding', color: 'text-blue-600' }
    ];

    const selectedOption = statusOptions.find(opt => opt.value === value) || statusOptions[0];

    return (
        <div className={`relative ${className}`}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-white text-left flex items-center justify-between hover:border-gray-400 transition-colors"
            >
                <span className={selectedOption.color || 'text-gray-700'}>
                    {selectedOption.label}
                </span>
                <ChevronDown size={20} className="text-gray-400" />
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute z-20 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
                        {statusOptions.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => {
                                    onChange(option.value);
                                    setIsOpen(false);
                                }}
                                className={`w-full px-4 py-3 text-left transition-colors ${option.value === 'paid'
                                    ? 'text-green-600 hover:bg-green-50'
                                    : option.value === 'unpaid'
                                        ? 'text-red-600 hover:bg-red-50'
                                        : 'text-blue-600 hover:bg-blue-50'
                                    }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

// Add Employee Modal Component
const AddEmployeeModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        status: 'paid',
        designation: ''
    });

    const handleSubmit = () => {
        console.log('Form submitted:', formData);
        // Add your form submission logic here
        onClose();
    };

    const handleGeneratePassword = () => {
        const password = Math.random().toString(36).slice(-8);
        alert(`Generated Password: ${password}`);
        // Add your password generation logic here
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative bg-[#F8FAFC] rounded-2xl shadow-2xl w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-8 border-b border-gray-200">
                    <h2 className="text-4xl font-bold text-gray-900">Add Employee</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X size={24} className="text-gray-500" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-8">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-8">Employee details :</h3>

                    <div className="space-y-6">
                        {/* Employee Name */}
                        <div>
                            <label className="block text-gray-700 text-base mb-2">
                                Employee Name :
                            </label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder=""
                            />
                        </div>

                        {/* Employee Email */}
                        <div>
                            <label className="block text-gray-700 text-base mb-2">
                                Employee email :
                            </label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder=""
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-gray-700 text-base mb-2">
                                Status :
                            </label>
                            <StatusDropdown
                                value={formData.status}
                                onChange={(value) => setFormData({ ...formData, status: value })}
                            />
                        </div>

                        {/* Designation */}
                        <div>
                            <label className="block text-gray-700 text-base mb-2">
                                Designation :
                            </label>
                            <input
                                type="text"
                                value={formData.designation}
                                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                placeholder=""
                            />
                        </div>
                    </div>

                    {/* Generate Password Button */}
                    <div className="flex justify-center mt-12">
                        <button
                            type="button"
                            onClick={handleGeneratePassword}
                            className="px-8 py-3 bg-[#7C3AED] text-white rounded-lg hover:bg-[#5A31A0] transition-colors font-medium text-base"
                        >
                            Generate Password
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export { AddEmployeeModal, StatusDropdown };