// src/pages/employee/EmployeeDashboard.js
import React, { useState, useEffect } from 'react';
import { Search, Bell, Plus } from 'lucide-react';
import EmployeeSidebar from '../../components/EmployeeSidebar';
import { fetchMyProjects, fetchMyTasks } from '../../data/mockEmployeeData';
import axios from 'axios';

// ProjectCard Sub-component
const ProjectCard = ({ project }) => {

  const handlestatus = () => {
    const now = new Date();
    const start = new Date(project.startDate);
    const end = new Date(project.endDate);

    if (now >= start && now <= end) return "In Progress";
    else if (now > end) return "Overdue";
    else return "Upcoming";
  };

  const status = handlestatus();

  // ✅ Dynamic color based on status
  const statusColor = {
    "In Progress": "bg-green-100 text-green-700",
    "Overdue": "bg-red-100 text-red-700",
    "Upcoming": "bg-gray-200 text-gray-700",
  }[status];

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-purple-600 font-semibold text-lg truncate pr-2">
          {project?.title}
        </h3>
        <span
          className={`${statusColor} text-xs px-3 py-1 rounded-full whitespace-nowrap font-medium`}
        >
          {status}
        </span>
      </div>

      <p className="text-gray-500 text-sm mb-4">{project?.endDate? new Date(project.endDate).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "No end date"}</p>

      <div className="flex -space-x-2">
        {project?.teamMembers?.map((member, index) => (
          <img
            key={member._id || index}
            src={member.profilepicture}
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
  const [isChecked, setIsChecked] = useState(task.isCompleted);
  const [isDailyGoal, setIsDailyGoal] = useState(task.setasDailyGoal);

  // ✅ Toggle Checkbox (mark/unmark visually)
  const handleCheckboxClick = () => {
    setIsChecked(!isChecked);
  };

  // ✅ Add to Daily Goal
  const handleAddToDailyGoal = async (title) => {
    try {
      await axios.post(
        `http://localhost:5000/api/v1/employee/setasgoal`,
        { setasDailyGoal: !isDailyGoal ,
            title:title
        },
        { withCredentials: true }
      );
      setIsDailyGoal(!isDailyGoal);
      alert(
        !isDailyGoal
          ? "Task added to your daily goals!"
          : "Task removed from daily goals!"
      );
    } catch (error) {
      console.error("Error updating daily goal:", error.message);
    }
  };

  // ✅ Mark as Completed
  const handleMarkCompleted = async (title) => {
    try {
      await axios.post(
        `http://localhost:5000/api/v1/employee/setcomplete`,
        { title:title},
        { withCredentials: true }
      );
      setIsChecked(true);
    } catch (error) {
      console.error("Error marking task complete:", error.message);
    }
  };

  // ✅ Hide completed tasks
  if (isChecked) return null;

  return (
    <div
      onClick={handleCheckboxClick}
      className={`flex items-center gap-4 py-4 border-b border-gray-100 last:border-b-0 rounded-lg cursor-pointer relative group transition-all ${
        isDailyGoal ? "bg-purple-50 border-purple-300" : "hover:bg-gray-50"
      }`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={isChecked}
        onChange={handleCheckboxClick}
        className="w-5 h-5 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
        onClick={(e) => e.stopPropagation()} // prevent div click from firing again
      />

      {/* Task Info */}
      <div className="flex-1">
        <h4
          className={`font-semibold text-gray-900 ${
            isChecked ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </h4>
        <p className="text-sm text-gray-500">{task.linkedProject}</p>
      </div>

      {/* Duration */}
      <span className="text-sm text-gray-500 whitespace-nowrap">
        {task.duration} days
      </span>

      {/* ⭐ Daily Goal Indicator */}
      {isDailyGoal && (
        <span className="absolute top-2 right-2 text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full shadow">
          Daily Goal
        </span>
      )}

      {/* Buttons */}
      <div className="flex gap-2 ml-4">
        <button
          onClick={() => {handleAddToDailyGoal(task.title)}}
          className={`px-3 py-1 rounded-lg text-sm font-medium border transition-all ${
            isDailyGoal
              ? "bg-white border-purple-400 text-purple-600"
              : "bg-purple-600 text-white border-transparent hover:bg-purple-700"
          }`}
        >
          {isDailyGoal ? "Remove Goal" : "Add to Goal"}
        </button>

        <button
          onClick={() => {
            handleMarkCompleted(task.title);
          }}
          className="px-3 py-1 rounded-lg text-sm font-medium bg-green-600 text-white hover:bg-green-700 transition"
        >
          Completed
        </button>
      </div>
    </div>
  );
};


// Main EmployeeDashboard Component
const EmployeeDashboard = () => {
    const[userData,setUserData]=useState([])
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const[progress,setProgress]=useState(0)
    const[allusers,setAllusers]=useState([])
    const [projectsWithEmployees, setProjectsWithEmployees] = useState([]);
    // const[allprojects,setAllprojects]=useState([])
    // const [projectsLoading, setProjectsLoading] = useState(true);
    const [Loading, setLoading] = useState(true);
    // const [projectsError, setProjectsError] = useState(null);
    const [Error, setError] = useState(null);

    // useEffect(() => {
    //     // Fetch projects
    //     const loadProjects = async () => {
    //         try {
    //             setProjectsLoading(true);
    //             setProjectsError(null);
    //             const data = await fetchMyProjects();
    //             setProjects(data);
    //         } catch (error) {
    //             setProjectsError(error.message);
    //         } finally {
    //             setProjectsLoading(false);
    //         }
    //     };

        

    //     // Fetch tasks
    //     const loadTasks = async () => {
    //         try {
    //             setTasksLoading(true);
    //             setTasksError(null);
    //             const data = await fetchMyTasks();
    //             setTasks(data);
    //         } catch (error) {
    //             setTasksError(error.message);
    //         } finally {
    //             setTasksLoading(false);
    //         }
    //     };

    //     loadProjects();
    //     loadTasks();
    // }, []);

     useEffect(() => {
     const fetchDetails = async () => {
    try {
        setLoading(true)
        setError(null)
      const response = await axios.get("http://localhost:5000/api/v1/employee/getdetails", {
        withCredentials: true, // very important if you’re using cookies for auth
      });
      setTasks(response.data.message.tasks)
      const data = response.data.message
      setUserData(data)
      console.log("Employee Details:", response.data.message);
    } catch (error) {
      setError(error.message)
    }finally{
        setLoading(false)

    }
  };

  fetchDetails();
}, []);

useEffect(() => {
  let progressValue = 0;
  if (userData.telegramid) progressValue += 16;
  if (userData.telegramsnap) progressValue += 16;
  if (userData.phonenumber) progressValue += 17;
  if (userData.topTrackerid) progressValue += 17;
  if (userData.topTrackerSnap) progressValue += 17;
  if (userData.profilepicture) progressValue += 17;

  setProgress(progressValue);
}, [userData]);

   useEffect(() => {
  const fetchProjects = async () => {
    if (!userData?._id) return; // wait until user data is ready

    try {
      setLoading(true);
      setError(null);

      const response = await axios.get("http://localhost:5000/api/v1/employee/getprojects", {
        withCredentials: true,
      });
      
    //   setAllprojects(response.data.message)
      // Filter only projects assigned to this employee
      const myProjects = response?.data?.message?.filter((proj) =>
        userData?.projects?.includes(proj._id)
      );

      setProjects(myProjects || []);
      console.log("🎯 Filtered Project Details:", myProjects);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  fetchProjects();
}, [userData]); // 👈 run only after userData updates

useEffect(() => {
  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/v1/employee/getallusers", {
        withCredentials: true,
      });

      const allUsersData = response.data.message;
      setAllusers(allUsersData);
      console.log("All Users:", allUsersData);

      if (!projects.length) return;

      const combined = projects.map((proj) => {
        const employeeList = proj.employeeAlloted
        console.log(employeeList)
        const assignedEmployees = allUsersData.filter((user) =>
          employeeList.includes(user._id)
        );
        return { ...proj, teamMembers: assignedEmployees };
      });

      setProjectsWithEmployees(combined);
      console.log("🔗 Projects with Employees:", combined);
    } catch (error) {
      console.error("Error fetching users:", error.message);
    }
  };

  if (projects.length > 0) fetchUsers();
}, [projects]); // ✅ Safe now because we are not mutating 'projects' anymore



    return (
        <div className="flex h-screen bg-[#F8FAFC]">
            {/* Sidebar */}
            <EmployeeSidebar userData={userData}/>

            {/* Main Content */}
            <div className="flex-1 ml-64 overflow-y-auto bg-white">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-200 px-8 py-4 z-10">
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
                                Welcome, {userData?.name?.split(" ")[0].toUpperCase()}
                            </h1>
                            <p className="text-gray-500">
                                Here is a quick overview of your work today
                            </p>
                        </div>
                        {/* Notification Icon */}
                        <button className="ml-4 relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
                            <Bell className="w-6 h-6 text-purple-600" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-purple-600 rounded-full"></span>
                        </button>
                    </div>

                    {/* Onboarding Completion Section */}
                 {progress < 100 && (
  <div className="bg-gray-50 rounded-lg p-6 mb-8">
    <h2 className="text-lg font-semibold text-gray-900 mb-4">
      Onboarding Completion:
    </h2>
    <div className="flex items-center gap-4">
      <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="bg-purple-600 h-full rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <span className="text-2xl font-bold text-gray-900">{progress}%</span>
    </div>
  </div>
)}

                    {/* My Projects Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">My Projects</h2>
                            <button className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                                <Plus className="w-5 h-5" />
                                New Project
                            </button>
                        </div>

                        {Loading ? (
                            <div className="text-center py-8 text-gray-500">
                                Loading projects...
                            </div>
                        ) : Error ? (
                            <div className="text-center py-8 text-red-500">
                                Error: {Error}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {projectsWithEmployees.map((project) => (
                                    <ProjectCard key={project.id} project={project}  />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* My Tasks Section */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">My Tasks</h2>
                            {/* <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
                                <Plus className="w-5 h-5" />
                                Add Daily Goals
                            </button> */}
                        </div>

                        {Loading ? (
                            <div className="text-center py-8 text-gray-500">
                                Loading tasks...
                            </div>
                        ) : Error ? (
                            <div className="text-center py-8 text-red-500">
                                Error: {Error}
                            </div>
                        ) : (
                            <div className="bg-white border border-gray-200 rounded-lg p-6">
                                {[...tasks].sort((a, b) => a.duration - b.duration)
                                           .map((task) => (
                                               <TaskItem key={task._id || task.id} task={task} />))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
            {/* <AddTaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            /> */}
        </div>
    );
};

export default EmployeeDashboard;