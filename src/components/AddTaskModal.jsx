import React, { useState } from 'react';
import { X } from 'lucide-react';

const AddTaskModal = ({ isOpen, onClose }) => {
    const [taskName, setTaskName] = useState('');
    const [projectName, setProjectName] = useState('');

    // Don't render anything if modal is not open
    if (!isOpen) return null;

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        // Create task object
        const taskData = {
            taskName,
            projectName,
            createdAt: new Date().toISOString()
        };

        console.log('Task created:', taskData);

        // You can add your API call here
        // Example: await createTask(taskData);

        // Reset form
        setTaskName('');
        setProjectName('');

        // Close modal
        onClose();
    };

    // Handle backdrop click
    const handleBackdropClick = (e) => {
        // Only close if clicking the backdrop itself, not the modal content
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
            onClick={handleBackdropClick}
        >
            {/* Modal Card */}
            <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                    aria-label="Close modal"
                >
                    <X size={24} />
                </button>

                {/* Form */}
                <form onSubmit={handleSubmit}>
                    {/* Task Name Field */}
                    <div className="mb-6">
                        <label className="block text-gray-900 font-medium mb-3 text-base">
                            Enter Task :
                        </label>
                        <input
                            type="text"
                            value={taskName}
                            onChange={(e) => setTaskName(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="Enter task name"
                            required
                        />
                    </div>

                    {/* Project Name Field */}
                    <div className="mb-8">
                        <label className="block text-gray-900 font-medium mb-3 text-base">
                            Enter Project :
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

                    {/* Done Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg hover:shadow-xl"
                    >
                        Done
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddTaskModal;