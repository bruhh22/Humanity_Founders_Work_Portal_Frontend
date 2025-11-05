// src/pages/employee/EmployeeDashboard.js
import React, { useState, useEffect } from 'react';
import { Search, Bell, Plus } from 'lucide-react';
import EmployeeSidebar from '../../components/EmployeeSidebar';
import { fetchMyProjects, fetchMyTasks } from '../../data/mockEmployeeData';
import AddTaskModal from '../../components/AddTaskModal';

// ProjectCard Sub-component
const ProjectCard = ({ project }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
                <h3 className="text-purple-600 font-semibold text-lg truncate pr-2">
                    {project.title}
                </h3>
                <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full whitespace-nowrap">
                    {project.status}
                </span>
            </div>

            <p className="text-gray-500 text-sm mb-4">{project.dueDate}</p>

            <div className="flex -space-x-2">
                {project.teamMembers.map((member, index) => (
                    <img
                        key={member.id}
                        src={member.avatar}
                        alt={member.name}
                        className="w-8 h-8 rounded-full border-2 border-white object-cover"
                        title={member.name}
                    />
                ))}
            </div>
        </div>
    );
};

// TaskItem Sub-component
const TaskItem = ({ task }) => {
    return (
        <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-b-0">
            <input
                type="checkbox"
                checked={task.completed}
                readOnly
                className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
            />

            <div className="flex-1">
                <h4 className={`font-semibold text-gray-900 ${task.completed ? 'line-through text-gray-400' : ''}`}>
                    {task.title}
                </h4>
                <p className="text-sm text-gray-500">{task.projectTitle}</p>
            </div>

            <span className="text-sm text-gray-500 whitespace-nowrap">
                {task.dueDate}
            </span>
        </div>
    );
};

// Main EmployeeDashboard Component
const EmployeeDashboard = () => {
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [projectsLoading, setProjectsLoading] = useState(true);
    const [tasksLoading, setTasksLoading] = useState(true);
    const [projectsError, setProjectsError] = useState(null);
    const [tasksError, setTasksError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);


    useEffect(() => {
        // Fetch projects
        const loadProjects = async () => {
            try {
                setProjectsLoading(true);
                setProjectsError(null);
                const data = await fetchMyProjects();
                setProjects(data);
            } catch (error) {
                setProjectsError(error.message);
            } finally {
                setProjectsLoading(false);
            }
        };

        // Fetch tasks
        const loadTasks = async () => {
            try {
                setTasksLoading(true);
                setTasksError(null);
                const data = await fetchMyTasks();
                setTasks(data);
            } catch (error) {
                setTasksError(error.message);
            } finally {
                setTasksLoading(false);
            }
        };

        loadProjects();
        loadTasks();
    }, []);

    return (
        <div className="flex h-screen bg-[#F8FAFC]">
            {/* Sidebar */}
            <EmployeeSidebar />

            {/* Main Content */}
            <div className="flex-1 ml-64 overflow-y-auto bg-[#F8FAFC]">
                {/* Header */}
                <div className="sticky top-0 bg-[#F8FAFC]  px-8 py-4 z-10">
                    <div className="flex items-center justify-between">
                        {/* Search Bar */}
                        <div className="flex-1 ">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search"
                                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Notification Icon
                        <button className="ml-4 relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Bell className="w-6 h-6 text-purple-600" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-purple-600 rounded-full"></span>
                        </button> */}
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="px-8 py-6 ">
                    {/* Welcome Section */}
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">
                                Welcome, Aishwarya!
                            </h1>
                            <p className="text-gray-500">
                                Here is a quick overview of your work today
                            </p>
                        </div>
                        {/* Notification Icon */}
                        <button className="ml-4 relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Bell className="w-9 h-9 text-purple-600 fill-[#7C3AED]" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-purple-600 rounded-full"></span>
                        </button>
                    </div>

                    {/* Onboarding Completion Section */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-8">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4">
                            Onboarding Completion:
                        </h2>
                        <div className="flex items-center gap-4">
                            <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                                <div
                                    className="bg-purple-600 h-full rounded-full transition-all duration-300"
                                    style={{ width: '40%' }}
                                ></div>
                            </div>
                            <span className="text-2xl font-bold text-gray-900">75%</span>
                        </div>
                    </div>

                    {/* My Projects Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">My Projects</h2>
                            {/* <button className="flex items-center gap-2 bg-[#7C3AED] text-white px-4 py-2 rounded-lg hover:bg-[#5A31A0] transition-colors">
                                <Plus className="w-5 h-5" />
                                New Project
                            </button> */}
                        </div>

                        {projectsLoading ? (
                            <div className="text-center py-8 text-gray-500">
                                Loading projects...
                            </div>
                        ) : projectsError ? (
                            <div className="text-center py-8 text-red-500">
                                Error: {projectsError}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {projects.map((project) => (
                                    <ProjectCard key={project.id} project={project} />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* My Tasks Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">My Tasks</h2>
                            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-[#7C3AED] text-white px-4 py-2 rounded-lg hover:bg-[#5A31A0] transition-colors">
                                <Plus className="w-5 h-5" />
                                Add Task
                            </button>
                        </div>

                        {tasksLoading ? (
                            <div className="text-center py-8 text-gray-500">
                                Loading tasks...
                            </div>
                        ) : tasksError ? (
                            <div className="text-center py-8 text-red-500">
                                Error: {tasksError}
                            </div>
                        ) : (
                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                {tasks.map((task) => (
                                    <TaskItem key={task.id} task={task} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default EmployeeDashboard;