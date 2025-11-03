// src/pages/employee/SchedulerPage.js
// Install date-fns: npm install date-fns

import React, { useState, useEffect } from 'react';
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isToday,
    addMonths,
    subMonths,
    isSameDay,
    parseISO
} from 'date-fns';
import { Calendar, Plus, ChevronLeft, ChevronRight, Search, Bell, Settings, LogOut } from 'lucide-react';
import { fetchCalendarEvents } from '../data/mockEmployeeData';

const SchedulerPage = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filters, setFilters] = useState({
        'My Meetings': true,
        'My Tasks': true,
        'Manager-Assigned': true
    });
    const [viewMode, setViewMode] = useState('Month'); // 'Day', 'Week', 'Month'

    // Fetch calendar events on mount
    useEffect(() => {
        const loadEvents = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await fetchCalendarEvents();
                setEvents(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadEvents();
    }, []);

    // Generate calendar days
    const generateCalendarDays = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(currentMonth);
        const calendarStart = startOfWeek(monthStart);
        const calendarEnd = endOfWeek(monthEnd);

        return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
    };

    // Get events for a specific day
    const getEventsForDay = (day) => {
        return events.filter(event => {
            const eventDate = parseISO(event.date);
            return isSameDay(eventDate, day) && filters[event.type];
        });
    };

    // Handle navigation
    const handlePrevMonth = () => {
        setCurrentMonth(subMonths(currentMonth, 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(addMonths(currentMonth, 1));
    };

    const handleToday = () => {
        setCurrentMonth(new Date());
    };

    // Handle filter toggle
    const toggleFilter = (filterName) => {
        setFilters(prev => ({
            ...prev,
            [filterName]: !prev[filterName]
        }));
    };

    // Get color classes based on event color
    const getEventColorClass = (color) => {
        const colorMap = {
            purple: 'bg-purple-100 text-purple-700 border-l-4 border-purple-500',
            green: 'bg-green-100 text-green-700 border-l-4 border-green-500',
            blue: 'bg-blue-100 text-blue-700 border-l-4 border-blue-500',
            yellow: 'bg-yellow-100 text-yellow-700 border-l-4 border-yellow-500'
        };
        return colorMap[color] || 'bg-gray-100 text-gray-700';
    };

    const days = generateCalendarDays();
    const daysOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    // Generate mini calendar for left sidebar
    const generateMiniCalendarDays = () => {
        const monthStart = startOfMonth(currentMonth);
        const monthEnd = endOfMonth(currentMonth);
        const calendarStart = startOfWeek(monthStart);
        const calendarEnd = endOfWeek(monthEnd);

        return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
    };

    const miniCalendarDays = generateMiniCalendarDays();

    return (
        <div className="flex h-screen bg-gray-50">
            {/* Left Sidebar */}
            <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
                {/* Header */}
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Calendar className="w-6 h-6 text-purple-600" />
                        <h1 className="text-xl font-bold text-gray-900">Scheduler</h1>
                    </div>

                    <button className="w-full flex items-center justify-center gap-2 bg-[#7C3AED] text-white px-4 py-3 rounded-lg hover:bg-purple-700 transition-colors">
                        <Plus className="w-5 h-5" />
                        Create
                    </button>
                </div>

                {/* Mini Calendar */}
                <div className="px-6 mb-6">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-semibold text-gray-900">
                            {format(currentMonth, 'MMMM yyyy')}
                        </span>
                        <div className="flex gap-1">
                            <button
                                onClick={handlePrevMonth}
                                className="p-1 hover:bg-gray-100 rounded"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button
                                onClick={handleNextMonth}
                                className="p-1 hover:bg-gray-100 rounded"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-7 gap-1 text-center">
                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                            <div key={idx} className="text-xs font-medium text-gray-500 py-1">
                                {day}
                            </div>
                        ))}
                        {miniCalendarDays.map((day, idx) => {
                            const isCurrentMonth = isSameMonth(day, currentMonth);
                            const today = isToday(day);

                            return (
                                <div
                                    key={idx}
                                    className={`
                    text-xs py-1 rounded cursor-pointer
                    ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700'}
                    ${today ? 'bg-[#7C3AED] text-white font-bold' : 'hover:bg-gray-100'}
                  `}
                                >
                                    {format(day, 'd')}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Filters */}
                <div className="px-6 mb-6">
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Filters</h3>
                    <div className="space-y-2">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={filters['My Meetings']}
                                onChange={() => toggleFilter('My Meetings')}
                                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                            />
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                <span className="text-sm text-gray-700">My Meetings</span>
                            </div>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={filters['My Tasks']}
                                onChange={() => toggleFilter('My Tasks')}
                                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                                <span className="text-sm text-gray-700">My Tasks</span>
                            </div>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={filters['Manager-Assigned']}
                                onChange={() => toggleFilter('Manager-Assigned')}
                                className="w-4 h-4 text-yellow-600 border-gray-300 rounded focus:ring-yellow-500"
                            />
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <span className="text-sm text-gray-700">Manager-Assigned</span>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Bottom Actions */}
                <div className="mt-auto border-t border-gray-200 p-6 space-y-3">
                    <button className="flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-colors w-full">
                        <Settings className="w-5 h-5" />
                        <span className="text-sm">Settings</span>
                    </button>
                    <button className="flex items-center gap-3 text-gray-600 hover:text-gray-900 transition-colors w-full">
                        <LogOut className="w-5 h-5" />
                        <span className="text-sm">Log out</span>
                    </button>
                </div>
            </div>

            {/* Main Calendar Area */}
            <div className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <div className="bg-white border-b border-gray-200 px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={handleToday}
                                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Today
                            </button>

                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handlePrevMonth}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={handleNextMonth}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </div>

                            <h2 className="text-2xl font-bold text-gray-900">
                                {format(currentMonth, 'MMMM yyyy')}
                            </h2>
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="flex bg-gray-100 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('Day')}
                                    className={`px-4 py-1 text-sm rounded-md transition-colors ${viewMode === 'Day' ? 'bg-white shadow-sm' : 'text-gray-600'
                                        }`}
                                >
                                    Day
                                </button>
                                <button
                                    onClick={() => setViewMode('Week')}
                                    className={`px-4 py-1 text-sm rounded-md transition-colors ${viewMode === 'Week' ? 'bg-white shadow-sm' : 'text-gray-600'
                                        }`}
                                >
                                    Week
                                </button>
                            </div>

                            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <Search className="w-5 h-5 text-gray-600" />
                            </button>

                            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                                <Bell className="w-5 h-5 text-gray-600" />
                                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Calendar Grid */}
                <div className="flex-1 overflow-auto bg-white">
                    {loading ? (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-gray-500">Loading calendar...</p>
                        </div>
                    ) : error ? (
                        <div className="flex items-center justify-center h-full">
                            <p className="text-red-500">Error: {error}</p>
                        </div>
                    ) : (
                        <div className="h-full p-4">
                            {/* Days of Week Header */}
                            <div className="grid grid-cols-7 border-b border-gray-200 ">
                                {daysOfWeek.map((day) => (
                                    <div
                                        key={day}
                                        className="bg-gray-50 py-3 text-center text-sm font-semibold text-gray-600"
                                    >
                                        {day}
                                    </div>
                                ))}
                            </div>

                            {/* Calendar Days Grid */}
                            <div className="grid grid-cols-7 border-l border-t border-gray-200 " style={{ gridAutoRows: '140px' }}>
                                {days.map((day, idx) => {
                                    const isCurrentMonth = isSameMonth(day, currentMonth);
                                    const today = isToday(day);
                                    const dayEvents = getEventsForDay(day);

                                    return (
                                        <div
                                            key={idx}
                                            className={`
                        bg-white p-2 overflow-hidden  border-r border-b border-gray-200
                        ${!isCurrentMonth ? 'bg-gray-50' : ''}
                        ${today ? 'bg-purple-50' : ''}
                        hover:bg-gray-50 transition-colors cursor-pointer
                      `}
                                        >
                                            <div className="flex items-start justify-start pl-4 mb-2">
                                                <span
                                                    className={`
                            text-sm font-medium
                            ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-900'}
                            ${today ? 'bg-[#7C3AED] text-white w-7 h-7 rounded-full flex items-center justify-center' : ''}
                          `}
                                                >
                                                    {format(day, 'd')}
                                                </span>
                                            </div>

                                            {/* Events for this day */}
                                            <div className="space-y-1">
                                                {dayEvents.slice(0, 3).map((event) => (
                                                    <div
                                                        key={event.id}
                                                        className={`
                              text-xs px-2 py-1 rounded truncate
                              ${getEventColorClass(event.color)}
                            `}
                                                        title={event.title}
                                                    >
                                                        {event.title}
                                                    </div>
                                                ))}
                                                {dayEvents.length > 3 && (
                                                    <div className="text-xs text-gray-500 px-2">
                                                        +{dayEvents.length - 3} more
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SchedulerPage;