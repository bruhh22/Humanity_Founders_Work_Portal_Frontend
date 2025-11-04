// src/data/mockEmployeeData.js

export const mockRedFlagsData = [
    {
        id: 1,
        name: 'Sarah Johnson',
        profilePictureUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        employeeId: '012',
        projectsAssigned: '02',
        status: 'Paid',
        designation: 'Senior Developer',
        warning: "Haven't updated the work since 3 days and top tracker isn't enabled"
    },
    {
        id: 2,
        name: 'Michael Chen',
        profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        employeeId: '015',
        projectsAssigned: '02',
        status: 'Unpaid',
        designation: 'UI Designer',
        warning: "Haven't updated the work since 3 days and top tracker isn't enabled"
    },
    {
        id: 3,
        name: 'Emma Williams',
        profilePictureUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        employeeId: '023',
        projectsAssigned: '03',
        status: 'Paid',
        designation: 'Project Manager',
        warning: "Haven't updated the work since 5 days and top tracker isn't enabled"
    },
    {
        id: 4,
        name: 'James Martinez',
        profilePictureUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        employeeId: '031',
        projectsAssigned: '01',
        status: 'UnPaid',
        designation: 'Backend Developer',
        warning: "Haven't updated the work since 7 days and top tracker isn't enabled"
    },
    {
        id: 1,
        name: 'Sarah Johnson',
        profilePictureUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        employeeId: '012',
        projectsAssigned: '02',
        status: 'Paid',
        designation: 'Senior Developer',
        warning: "Haven't updated the work since 3 days and top tracker isn't enabled"
    },
    {
        id: 2,
        name: 'Michael Chen',
        profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        employeeId: '015',
        projectsAssigned: '02',
        status: 'UnPaid',
        designation: 'UI Designer',
        warning: "Haven't updated the work since 3 days and top tracker isn't enabled"
    },
    {
        id: 3,
        name: 'Emma Williams',
        profilePictureUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        employeeId: '023',
        projectsAssigned: '03',
        status: 'Paid',
        designation: 'Project Manager',
        warning: "Haven't updated the work since 5 days and top tracker isn't enabled"
    },
    {
        id: 4,
        name: 'James Martinez',
        profilePictureUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        employeeId: '031',
        projectsAssigned: '01',
        status: 'UnPaid',
        designation: 'Backend Developer',
        warning: "Haven't updated the work since 7 days and top tracker isn't enabled"
    }
];

export const mockNewlyHiredData = [
    {
        id: 5,
        name: 'Olivia Brown',
        profilePictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        employeeId: '045',
        status: 'Paid',
        designation: 'Frontend Developer',
        joiningDate: '02/10/25',
        hasAlert: false
    },
    {
        id: 6,
        name: 'David Lee',
        profilePictureUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
        employeeId: '047',
        status: 'Onboarding',
        designation: 'Data Analyst',
        joiningDate: '02/10/25',
        hasAlert: true
    },
    // {
    //     id: 7,
    //     name: 'Sophia Taylor',
    //     profilePictureUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150',
    //     employeeId: '049',
    //     status: 'Paid',
    //     designation: 'QA Engineer',
    //     joiningDate: '05/10/25',
    //     hasAlert: false
    // },
    // {
    //     id: 8,
    //     name: 'Daniel Wilson',
    //     profilePictureUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    //     employeeId: '051',
    //     status: 'Onboarding',
    //     designation: 'DevOps Engineer',
    //     joiningDate: '08/10/25',
    //     hasAlert: true
    // }
];

// Mock data for employee projects
export const mockMyProjectsData = [
    {
        id: 1,
        title: 'FaceGPT: Face tracking App',
        status: 'in progress',
        dueDate: 'Due in 4 days',
        teamMembers: [
            { id: 1, name: 'Sarah', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
            { id: 2, name: 'Michael', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
            { id: 3, name: 'Emma', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' }
        ]
    },
    {
        id: 2,
        title: 'FaceGPT: Face tracking App',
        status: 'in progress',
        dueDate: 'Due in 4 days',
        teamMembers: [
            { id: 1, name: 'Sarah', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
            { id: 2, name: 'Michael', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
            { id: 3, name: 'Emma', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' }
        ]
    },
    {
        id: 3,
        title: 'FaceGPT: Face tracking App',
        status: 'in progress',
        dueDate: 'Due in 4 days',
        teamMembers: [
            { id: 1, name: 'Sarah', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' },
            { id: 2, name: 'Michael', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150' },
            { id: 3, name: 'Emma', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150' }
        ]
    }
];

// Mock data for employee tasks
export const mockMyTasksData = [
    {
        id: 1,
        title: 'Finalise new homepage mockups',
        projectTitle: 'FaceGPT: Face tracking App',
        dueDate: 'Today',
        completed: false
    },
    {
        id: 2,
        title: 'Review authentication flow',
        projectTitle: 'FaceGPT: Face tracking App',
        dueDate: 'Tomorrow',
        completed: false
    },
    {
        id: 3,
        title: 'Update component library',
        projectTitle: 'Design System',
        dueDate: 'Nov 5',
        completed: true
    }
];

// Mock data for calendar events
export const mockCalendarEventsData = [
    {
        id: 1,
        title: '10:00 AM Q4 Planning',
        date: '2025-11-05',
        color: 'purple',
        type: 'My Meetings'
    },
    {
        id: 2,
        title: 'Finalize report draft',
        date: '2025-11-05',
        color: 'blue',
        type: 'My Tasks'
    },
    {
        id: 3,
        title: '1:1 with Manager',
        date: '2025-10-06',
        color: 'green',
        type: 'My Meetings'
    },
    {
        id: 4,
        title: 'Submit performance review',
        date: '2025-10-20',
        color: 'yellow',
        type: 'Manager-Assigned'
    },
    {
        id: 5,
        title: 'Team standup',
        date: '2025-12-05',
        color: 'green',
        type: 'My Meetings'
    },
    {
        id: 6,
        title: 'Code review session',
        date: '2025-12-12',
        color: 'blue',
        type: 'My Tasks'
    },
    {
        id: 7,
        title: 'Sprint planning',
        date: '2025-10-16',
        color: 'purple',
        type: 'My Meetings'
    },
    {
        id: 8,
        title: 'Client presentation',
        date: '2025-10-18',
        color: 'yellow',
        type: 'Manager-Assigned'
    },
    {
        id: 9,
        title: 'Design review',
        date: '2025-10-23',
        color: 'blue',
        type: 'My Tasks'
    },
    {
        id: 10,
        title: 'Department meeting',
        date: '2025-11-26',
        color: 'green',
        type: 'My Meetings'
    }
];

// Mock data with complete profiles for each employee
const mockEmployeesWithProfiles = {
    'EMP001': {
        id: 'EMP001',
        name: 'Sarah Johnson',
        designation: 'Senior Developer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        projects: [
            {
                id: 1,
                title: 'E-Commerce Platform',
                subtitle: 'Web Application',
                status: 'Active',
                progress: 75
            },
            {
                id: 2,
                title: 'Mobile Banking App',
                subtitle: 'Mobile Application',
                status: 'Active',
                progress: 45
            }
        ],
        topTrackerLogs: [
            {
                id: 1,
                projectName: 'E-Commerce Platform',
                timeTracked: '6 hrs : 30 minutes',
                screenshots: 25,
                mouseClicks: 450,
                keyboardHits: 380,
                highlighted: true
            },
            {
                id: 2,
                projectName: 'Mobile Banking App',
                timeTracked: '4 hrs : 15 minutes',
                screenshots: 18,
                mouseClicks: 320,
                keyboardHits: 290,
                highlighted: false
            }
        ],
        updates: {
            calendar: {
                currentMonth: 'November',
                currentYear: 2025,
                selectedDate: 4,
                days: Array.from({ length: 30 }, (_, i) => i + 1)
            }
        },
        galleryImages: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
            'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400',
            'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400',
            'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
            'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
        ],
        personalDetails: {
            'Full Name': 'Sarah Johnson',
            'Employee ID': 'EMP001',
            'Email': 'sarah.johnson@company.com',
            'Phone': '+91 9876543210',
            'Department': 'Engineering',
            'Designation': 'Senior Developer',
            'Joining Date': '15/03/2022',
            'Location': 'Bangalore, India',
            'Reporting Manager': 'John Doe'
        }
    },
    'EMP002': {
        id: 'EMP002',
        name: 'Michael Chen',
        designation: 'UI Designer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        projects: [
            {
                id: 1,
                title: 'Design System Revamp',
                subtitle: 'UI/UX Project',
                status: 'Active',
                progress: 90
            }
        ],
        topTrackerLogs: [
            {
                id: 1,
                projectName: 'Design System Revamp',
                timeTracked: '5 hrs : 45 minutes',
                screenshots: 30,
                mouseClicks: 520,
                keyboardHits: 180,
                highlighted: true
            }
        ],
        updates: {
            calendar: {
                currentMonth: 'November',
                currentYear: 2025,
                selectedDate: 4,
                days: Array.from({ length: 30 }, (_, i) => i + 1)
            }
        },
        galleryImages: [
            'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400',
            'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400',
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400'
        ],
        personalDetails: {
            'Full Name': 'Michael Chen',
            'Employee ID': 'EMP002',
            'Email': 'michael.chen@company.com',
            'Phone': '+91 9876543211',
            'Department': 'Design',
            'Designation': 'UI Designer',
            'Joining Date': '20/06/2023',
            'Location': 'Mumbai, India',
            'Reporting Manager': 'Jane Smith'
        }
    },
    'EMP003': {
        id: 'EMP003',
        name: 'Emma Williams',
        designation: 'Project Manager',
        profilePictureUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        projects: [
            {
                id: 1,
                title: 'Client Portal Development',
                subtitle: 'Web Platform',
                status: 'Active',
                progress: 60
            },
            {
                id: 2,
                title: 'Analytics Dashboard',
                subtitle: 'Business Intelligence',
                status: 'Active',
                progress: 35
            },
            {
                id: 3,
                title: 'Mobile App Redesign',
                subtitle: 'Mobile Application',
                status: 'Active',
                progress: 80
            }
        ],
        topTrackerLogs: [
            {
                id: 1,
                projectName: 'Client Portal Development',
                timeTracked: '4 hrs : 20 minutes',
                screenshots: 15,
                mouseClicks: 280,
                keyboardHits: 220,
                highlighted: true
            },
            {
                id: 2,
                projectName: 'Analytics Dashboard',
                timeTracked: '3 hrs : 00 minutes',
                screenshots: 12,
                mouseClicks: 200,
                keyboardHits: 180,
                highlighted: false
            }
        ],
        updates: {
            calendar: {
                currentMonth: 'November',
                currentYear: 2025,
                selectedDate: 4,
                days: Array.from({ length: 30 }, (_, i) => i + 1)
            }
        },
        galleryImages: [
            'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400',
            'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400',
            'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400'
        ],
        personalDetails: {
            'Full Name': 'Emma Williams',
            'Employee ID': 'EMP003',
            'Email': 'emma.williams@company.com',
            'Phone': '+91 9876543212',
            'Department': 'Management',
            'Designation': 'Project Manager',
            'Joining Date': '10/01/2021',
            'Location': 'Delhi, India',
            'Reporting Manager': 'Robert Brown'
        }
    },
    'EMP004': {
        id: 'EMP004',
        name: 'James Martinez',
        designation: 'Backend Developer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        projects: [
            {
                id: 1,
                title: 'API Gateway Implementation',
                subtitle: 'Microservices',
                status: 'Active',
                progress: 55
            }
        ],
        topTrackerLogs: [
            {
                id: 1,
                projectName: 'API Gateway Implementation',
                timeTracked: '7 hrs : 10 minutes',
                screenshots: 28,
                mouseClicks: 380,
                keyboardHits: 450,
                highlighted: true
            }
        ],
        updates: {
            calendar: {
                currentMonth: 'November',
                currentYear: 2025,
                selectedDate: 4,
                days: Array.from({ length: 30 }, (_, i) => i + 1)
            }
        },
        galleryImages: [
            'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400',
            'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400'
        ],
        personalDetails: {
            'Full Name': 'James Martinez',
            'Employee ID': 'EMP004',
            'Email': 'james.martinez@company.com',
            'Phone': '+91 9876543213',
            'Department': 'Engineering',
            'Designation': 'Backend Developer',
            'Joining Date': '05/08/2022',
            'Location': 'Pune, India',
            'Reporting Manager': 'John Doe'
        }
    },
    'EMP005': {
        id: 'EMP005',
        name: 'Olivia Brown',
        designation: 'Frontend Developer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        projects: [
            {
                id: 1,
                title: 'Component Library',
                subtitle: 'React Components',
                status: 'Active',
                progress: 70
            }
        ],
        topTrackerLogs: [
            {
                id: 1,
                projectName: 'Component Library',
                timeTracked: '5 hrs : 30 minutes',
                screenshots: 22,
                mouseClicks: 400,
                keyboardHits: 350,
                highlighted: true
            }
        ],
        updates: {
            calendar: {
                currentMonth: 'November',
                currentYear: 2025,
                selectedDate: 4,
                days: Array.from({ length: 30 }, (_, i) => i + 1)
            }
        },
        galleryImages: [
            'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400',
            'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=400'
        ],
        personalDetails: {
            'Full Name': 'Olivia Brown',
            'Employee ID': 'EMP005',
            'Email': 'olivia.brown@company.com',
            'Phone': '+91 9876543214',
            'Department': 'Engineering',
            'Designation': 'Frontend Developer',
            'Joining Date': '12/02/2024',
            'Location': 'Hyderabad, India',
            'Reporting Manager': 'Jane Smith'
        }
    }
};

// Mock API function to fetch employee profile
export const fetchEmployeeProfileData = (employeeId) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.95) {
                reject(new Error('Failed to fetch employee profile data'));
            } else {
                const profile = mockEmployeesWithProfiles[employeeId];
                if (profile) {
                    resolve(profile);
                } else {
                    reject(new Error('Employee not found'));
                }
            }
        }, 800);
    });
};

// Mock employees list data
const employeesListData = [
    {
        id: 'EMP001',
        name: 'Sarah Johnson',
        employeeId: 'EMP001',
        post: 'Senior Developer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        verificationStatus: 'Verified',
        status: 'Paid'
    },
    {
        id: 'EMP002',
        name: 'Michael Chen',
        employeeId: 'EMP002',
        post: 'UI Designer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        verificationStatus: 'Pending',
        status: 'Paid'
    },
    {
        id: 'EMP003',
        name: 'Emma Williams',
        employeeId: 'EMP003',
        post: 'Project Manager',
        profilePictureUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        verificationStatus: 'Verified',
        status: 'Paid'
    },
    {
        id: 'EMP004',
        name: 'James Martinez',
        employeeId: 'EMP004',
        post: 'Backend Developer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
        verificationStatus: 'Verified',
        status: 'UnPaid'
    },
    {
        id: 'EMP005',
        name: 'Olivia Brown',
        employeeId: 'EMP005',
        post: 'Frontend Developer',
        profilePictureUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        verificationStatus: 'Verified',
        status: 'Paid'
    }
];

export const fetchEmployeesListData = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(employeesListData);
        }, 500);
    });
};

// API function to fetch calendar events
export const fetchCalendarEvents = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.9) {
                reject(new Error('Failed to fetch calendar events'));
            } else {
                resolve(mockCalendarEventsData);
            }
        }, 800);
    });
};


// API function to fetch employees list
// export const fetchEmployeesListData = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (Math.random() > 0.9) {
//                 reject(new Error('Failed to fetch employees list data'));
//             } else {
//                 resolve(employeesListData);
//             }
//         }, 1500);
//     });
// };

// Mock API functions with simulated delays
export const fetchRedFlagsData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate occasional errors (10% chance)
            if (Math.random() > 0.9) {
                reject(new Error('Failed to fetch red flags data'));
            } else {
                resolve(mockRedFlagsData);
            }
        }, 1500);
    });
};

export const fetchNewlyHiredData = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simulate occasional errors (10% chance)
            if (Math.random() > 0.9) {
                reject(new Error('Failed to fetch newly hired data'));
            } else {
                resolve(mockNewlyHiredData);
            }
        }, 2000);
    });
};

// NEW: API function to fetch employee's projects
export const fetchMyProjects = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.9) {
                reject(new Error('Failed to fetch projects data'));
            } else {
                resolve(mockMyProjectsData);
            }
        }, 1200);
    });
};

// NEW: API function to fetch employee's tasks
export const fetchMyTasks = () => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.9) {
                reject(new Error('Failed to fetch tasks data'));
            } else {
                resolve(mockMyTasksData);
            }
        }, 1000);
    });
};


// Mock API function - Add this to your mockEmployeeData.js file
// const fetchEmployeeProfileData = (employeeId) => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (Math.random() > 0.9) {
//                 reject(new Error('Failed to fetch employee profile data'));
//             } else {
//                 resolve({
//                     id: employeeId,
//                     name: 'Username ID',
//                     designation: 'UI/UX Designer',
//                     profilePictureUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
//                     projects: [
//                         {
//                             id: 1,
//                             title: 'FaceGPT : Face tracking app',
//                             subtitle: 'Mobile Application',
//                             status: 'Active',
//                             progress: 60
//                         },
//                         {
//                             id: 2,
//                             title: 'FaceGPT : Face tracking app',
//                             subtitle: 'Mobile Application',
//                             status: 'Active',
//                             progress: 60
//                         }
//                     ],
//                     topTrackerLogs: [
//                         {
//                             id: 1,
//                             projectName: 'Humanity Founders',
//                             timeTracked: '3 hrs : 00 minutes',
//                             screenshots: 10,
//                             mouseClicks: 220,
//                             keyboardHits: 200,
//                             highlighted: true
//                         },
//                         {
//                             id: 2,
//                             projectName: 'Humanity Founders',
//                             timeTracked: '3 hrs : 00 minutes',
//                             screenshots: 10,
//                             mouseClicks: 220,
//                             keyboardHits: 200,
//                             highlighted: false
//                         },
//                         {
//                             id: 3,
//                             projectName: 'Humanity Founders',
//                             timeTracked: '3 hrs : 00 minutes',
//                             screenshots: 10,
//                             mouseClicks: 220,
//                             keyboardHits: 200,
//                             highlighted: false
//                         }
//                     ],
//                     updates: {
//                         calendar: {
//                             currentMonth: 'October',
//                             currentYear: 2025,
//                             selectedDate: 7,
//                             days: Array.from({ length: 31 }, (_, i) => i + 1)
//                         }
//                     },
//                     galleryImages: [
//                         'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
//                         'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
//                         'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400',
//                         'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400',
//                         'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400',
//                         'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400'
//                     ],
//                     personalDetails: {
//                         'Full Name': 'Aishwarya Gupta',
//                         'Employee ID': 'EMP001',
//                         'Email': 'aishwarya@company.com',
//                         'Phone': '+91 9876543210',
//                         'Department': 'Design',
//                         'Designation': 'UI/UX Designer',
//                         'Joining Date': '01/05/2023',
//                         'Location': 'Secunderabad, India',
//                         'Reporting Manager': 'John Doe'
//                     }
//                 });
//             }
//         }, 1000);
//     });
// };


