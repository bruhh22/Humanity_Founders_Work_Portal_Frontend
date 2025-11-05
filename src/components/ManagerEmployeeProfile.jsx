import React, { useState, useEffect } from 'react';
import { Calendar, Mail, X } from 'lucide-react';
import { fetchEmployeeProfileData } from '../data/mockEmployeeData';
import axios from 'axios'

// Mock API function - Add this to your mockEmployeeData.js file


// ProjectsTab Component
const ProjectsTab = ({ projects }) => {
  const [teamLeads, setTeamLeads] = useState({});
  

  const teamleadname = async (id) => {
    try {
      const response = await axios.post(
        "http://localhost:5000/api/v1/manager/getemployeebyid",
        { id },
        { withCredentials: true }
      );
      return response.data.message?.name || "Unknown";
    } catch (error) {
      console.error("Error fetching team leader:", error);
      return "Unknown";
    }
  };

  // Fetch all team leads when projects change
  useEffect(() => {
    const fetchTeamLeads = async () => {
      const leadData = {};
      for (const proj of projects) {
        if (proj.projectleader) {
          const name = await teamleadname(proj.projectleader);
          leadData[proj._id] = name;
        }
      }
      setTeamLeads(leadData);
    };

    if (projects.length > 0) fetchTeamLeads();
  }, [projects]);

  return (
    <div className="space-y-6 mt-6">
      {projects.map((project) => (
        <div
          key={project._id}
          className="border border-gray-200 rounded-2xl p-6 bg-white"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-bold text-gray-900">
                {project.title}
              </h3>
              <p className="text-gray-500 mt-1">
                Team Leader :{" "}
                {teamLeads[project._id] ? teamLeads[project._id] : "Loading..."}
              </p>
            </div>
            <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              {new Date() >= new Date(project.startdate) && new Date() <= new Date(project.enddate)? "Completed":"Active"}
            </span>
          </div>
          <div className="flex items-center justify-end mb-2">
            <span className="text-sm font-semibold text-gray-900">
              {Math.floor(Math.random() * 100)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-[#7C3AED] h-3 rounded-full transition-all duration-300"
              style={{ width: `${60}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};


// TopTrackerTab Component
const TopTrackerTab = ({ logs }) => {
    return (
        <div className="space-y-4 mt-6">
            {logs.map((log) => (
                <div
                    key={log.id}
                    className={`rounded-2xl p-6 ${log.highlighted
                        ? 'border-2 border-purple-400 bg-purple-50'
                        : 'border border-gray-200 bg-white'
                        }`}
                >
                    <h3 className="text-base font-bold text-gray-900 mb-2">{log.projectName}</h3>
                    <p className="mb-4">
                        <span className="text-gray-500">Time tracked : </span>
                        <span className="text-purple-600 font-semibold">{log.timeTracked}</span>
                    </p>
                    <div className="flex gap-8 text-sm">
                        <div>
                            <span className="text-gray-500">Screenshots : </span>
                            <span className="text-purple-600 font-semibold">{log.screenshots}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">Mouse clicks : </span>
                            <span className="text-purple-600 font-semibold">{log.mouseClicks}</span>
                        </div>
                        <div>
                            <span className="text-gray-500">keyboard hits : </span>
                            <span className="text-purple-600 font-semibold">{log.keyboardHits}</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

// UpdatesTab Component
const UpdatesTab = ({ updates = [] }) => {
  const weekDays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

  // 🗓️ Get current month & year
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  // 🗓️ Days in month + grid alignment
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const adjustedOffset = firstDayOffset === 0 ? 6 : firstDayOffset - 1;

  const selectedDate = today.getDate();

  // ✅ Extract day numbers from updates array
  const updatedDays = updates
    .map((u) => {
      const date = new Date(u.date || u.createdAt || u);
      return date.getMonth() === month && date.getFullYear() === year
        ? date.getDate()
        : null;
    })
    .filter(Boolean);

  return (
    <div className="mt-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-2 mb-4">
          {weekDays.map((day, index) => (
            <div
              key={day}
              className={`text-center py-3 text-sm font-medium ${
                index === 0 ? 'text-purple-600' : 'text-gray-500'
              }`}
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-2">
          {/* Empty cells before month starts */}
          {Array.from({ length: adjustedOffset }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}

          {/* Month days */}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const isToday = day === selectedDate;
            const isUpdated = updatedDays.includes(day);

            // 🔴 Missed update condition (past days, no update)
            const isMissed = day < selectedDate && !isUpdated;

            return (
              <div
                key={day}
                className={`aspect-square flex items-center justify-center text-base border rounded-lg transition-all duration-200 ${
                  isUpdated
                    ? 'bg-green-100 border-green-500 text-green-700 font-semibold'
                    : isToday
                    ? 'bg-purple-100 border-purple-600 text-purple-600 font-semibold'
                    : isMissed
                    ? 'bg-red-100 border-red-500 text-red-600 font-semibold'
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                {day < 10 ? `0${day}` : day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};



// GalleryTab Component
const GalleryTab = ({ image1, image2 }) => {
  const [images, setImages] = useState([]);

  useEffect(() => {
    // build image array safely (avoids nulls or duplicates)
    const arr = [image1, image2].filter(Boolean);
    setImages(arr);
  }, [image1, image2]); // run only when props change

  return (
    <div className="mt-6 grid grid-cols-3 gap-4">
      {images.map((imageUrl, index) => (
        <div
          key={index}
          className="aspect-[4/3] rounded-xl overflow-hidden border border-gray-200 bg-gray-100"
        >
          <img
            src={imageUrl}
            alt={`Gallery ${index + 1}`}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      ))}
    </div>
  );
};


// PersonalDetailsTab Component
const PersonalDetailsTab = ({ details }) => {
    const allowedKeys = ["name", "email", "designation", "phonenumber" ,"telegramid","topTrackerid"];
    return (
        <div className="mt-6">
            <div className="bg-white rounded-2xl border border-gray-200 p-8">
                <div className="grid grid-cols-2 gap-x-12 gap-y-6">
                    {Object.entries(details)
                    .filter(([key]) => allowedKeys.includes(key))
                    .map(([key, value]) => (
                        <div key={key} className="flex flex-col">
                            <span className="text-sm text-gray-500 mb-2">{key}</span>
                            <span className="text-base font-medium text-gray-900">{value}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// Main EmployeeProfile Component
const ManagerEmployeeProfile = ({ employeeId}) => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [employeeData, setEmployeeData] = useState(null);
    const [activeTab, setActiveTab] = useState('Projects');
    const[projects,setProjects]=useState([])
    const [showModal, setShowModal] = useState(false);
    const [showTaskModal, setShowTaskModal] = useState(false);
    const [taskData, setTaskData] = useState({
      employeeid:employeeId,
      title: "",
      linkedproject: "",
      assigneddate: "",
      duration: "",
      details: "",
});
  const [message, setMessage] = useState("");


    const tabs = ['Projects', 'TopTracker', 'Updates', 'Gallery', 'Personal Details'];

    useEffect(() => {
        const loadEmployeeData = async () => {
            try {
                setLoading(true);
                setError(null);
                const response = await axios.post("http://localhost:5000/api/v1/manager/getemployeebyid",{
                id:employeeId,
            },{withCredentials:true})
            console.log(response.data.message)
                setEmployeeData(response.data.message);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        loadEmployeeData();
    }, [employeeId]);

    const sendmail = async() =>{
       try {
        const response = await axios.post("http://localhost:5000/api/v1/manager/sendmail",{
         message:message,
         email:employeeData.email
        },{withCredentials:true})
        console.log(response)
       
        
       } catch (error) {
        console.log("Error in sending mail",error.message)
       }finally{
         setMessage("");
           setShowModal(false);
       }
    }

    const handleTaskSubmit = async() =>{
      try {
        const response = await axios.post("http://localhost:5000/api/v1/manager/assigntask",taskData,{withCredentials:true})
        console.log(response)
         
        
       } catch (error) {
        console.log("Error in assigning task",error.message)
       }finally{
         setShowTaskModal(false)
       }
    }

     useEffect(() => {
  const fetchProjects = async () => {
    if (!employeeData?._id) return; // wait until user data is ready

    try {
      setLoading(true);
      setError(null);

      const response = await axios.get("http://localhost:5000/api/v1/employee/getprojects", {
        withCredentials: true,
      });
      
    //   setAllprojects(response.data.message)
      // Filter only projects assigned to this employee
      const myProjects = response?.data?.message?.filter((proj) =>
        employeeData?.projects?.includes(proj._id)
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
}, [employeeData]); // 👈 run only after userData updates

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading employee profile...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gray-50">
                <div className="text-center bg-white p-8 rounded-2xl border border-red-200">
                    <p className="text-red-600 font-semibold mb-2">Error loading profile</p>
                    <p className="text-gray-600">{error}</p>
                </div>
            </div>
        );
    }

    if (!employeeData) return null;

    return (
        <>
        <div className="bg-white rounded-3xl border border-gray-200 shadow-sm w-[700px]  mx-auto  p-6">

            {/*  <div className="min-h-screen bg-gray-50 flex justify-center py-10 px-6">*/}
            {/* <div className="max-w-5xl mx-auto"> */}
            {/* <div className="w-full max-w-7xl"> */}

            {/* Profile Header */}
            <div className="bg-white rounded-3xl p-4 mb-4 shadow-sm">
                <div className="flex items-start gap-6">
                    <img
                        src={employeeData.profilepicture}
                        alt={employeeData.name}
                        className="w-24 h-24 rounded-full object-cover"
                    />
                    <div className="flex-1">
                        <h1 className="text-xl font-bold text-gray-900 mb-2">{employeeData.name}</h1>
                        <p className="text-lg text-gray-500 mb-6">{employeeData.designation}</p>
                        <div className="flex gap-3">
                            <button onClick = {()=>{setShowTaskModal(true)}} className="flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                                <Calendar size={20} />
                                Schedule Task
                            </button>
                            <button onClick = {()=>{setShowModal(true)}}className="flex items-center gap-2 px-6 py-3 bg-[#7C3AED] text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
                                <Mail size={20} />
                                Send email
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="bg-white rounded-t-3xl border-b border-gray-200">
                <div className="flex gap-8 px-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`py-6 text-base font-medium transition-colors relative ${activeTab === tab
                                ? 'text-[#7C3AED]'
                                : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab}
                            {activeTab === tab && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#7C3AED]" />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="bg-white rounded-b-3xl p-8 shadow-sm">
                {activeTab === 'Projects' && <ProjectsTab projects={projects} />}
                {activeTab === 'TopTracker' && <TopTrackerTab logs={employeeData.topTrackerLogs} />}
                {activeTab === 'Updates' && <UpdatesTab updates={employeeData?.updates} />}
                {activeTab === 'Gallery' && <GalleryTab image1={employeeData.telegramsnap} image2={employeeData.topTrackerSnap} />}
                {activeTab === 'Personal Details' && (
                    <PersonalDetailsTab details={employeeData} />
                )}
            </div>
        </div>


{/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-3xl w-[500px] p-6 relative shadow-xl">
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              <X size={22} />
            </button>

            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Send Message to {employeeData.name}
            </h2>

            <textarea
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message here..."
              className="w-full border border-gray-300 rounded-xl p-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
            />

            <div className="flex justify-end mt-5 gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={sendmail}
                className="px-6 py-2 rounded-lg bg-[#7C3AED] text-white hover:bg-purple-700 transition"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}


{showTaskModal && (
  <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
    <div className="bg-white rounded-3xl w-[550px] p-6 relative shadow-xl">
      {/* Close Button */}
      <button
        onClick={() => setShowTaskModal(false)}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
      >
        <X size={22} />
      </button>

      <h2 className="text-lg font-semibold text-gray-900 mb-4">
        Schedule Task for {employeeData.name}
      </h2>

      <div className="space-y-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Task Title
          </label>
          <input
            type="text"
            value={taskData.title}
            onChange={(e) =>
              setTaskData({ ...taskData, title: e.target.value })
            }
            placeholder="Enter task title"
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />
        </div>

        {/* Linked Project */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Linked Project
          </label>
          <select
            value={taskData.linkedproject}
            onChange={(e) =>
              setTaskData({ ...taskData, linkedproject: e.target.value })
            }
            className="w-full border border-gray-300 rounded-xl p-3 bg-white focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          >
            <option value="">Select project</option>
            {projects.map((p) => (
              <option key={p._id} value={p.name}>
                {p.title}
              </option>
            ))}
          </select>
        </div>

        {/* Assigned Date */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Assigned Date
          </label>
          <input
            type="date"
            value={taskData.assigneddate}
            onChange={(e) =>
              setTaskData({ ...taskData, assigneddate: e.target.value })
            }
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Duration (days)
          </label>
          <input
            type="number"
            min="1"
            value={taskData.duration}
            onChange={(e) =>
              setTaskData({ ...taskData, duration: e.target.value })
            }
            placeholder="Enter duration"
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Description
          </label>
          <textarea
            rows={4}
            value={taskData.details}
            onChange={(e) =>
              setTaskData({ ...taskData, details: e.target.value })
            }
            placeholder="Write task details..."
            className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end mt-6 gap-3">
        <button
          onClick={() => setShowTaskModal(false)}
          className="px-6 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 transition"
        >
          Cancel
        </button>
        <button
          onClick={handleTaskSubmit}
          className="px-6 py-2 rounded-lg bg-[#7C3AED] text-white hover:bg-purple-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  </div>
)}

</>
    );
};

export default ManagerEmployeeProfile;