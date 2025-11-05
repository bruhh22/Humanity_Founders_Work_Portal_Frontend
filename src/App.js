import React from 'react'
import EmployeeLoginPage from './pages/Employee/EmployeeLoginPage'
import { Routes, Route } from 'react-router-dom';
import TelegramConnectPage from './pages/Employee/TelegramConnectPage';
import TopTrackerConnectPage from './pages/Employee/TopTrackerConnectPage';
import ManagerHomePage from './pages/Manager/ManagerHomePage';
import ManagerEmployeesPage from './pages/Manager/ManagerEmployeesPage';
import ManagerProjectsPage from './pages/Manager/ManagerProjectsPage';
import ManagerDashboard from './pages/Manager/ManagerDashboardPage';
import EmployeeDashboard from './pages/Employee/EmployeeDashboardPage';
import SchedulerPage from './pages/SchedulerPage';
import OnboardingTutorialScreen from './pages/Employee/OnboardingTutorialPage';
import CreateProjectPage from './components/CreateProjectPage';
import OnboardingWelcomePage from './pages/Employee/onboardingWelcomePage';
import EmployeeProjectsPage from './pages/Employee/EmployeeProjectsPage';



const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<OnboardingWelcomePage />} />
        <Route path='/employee/login' element={<EmployeeLoginPage />} />
        <Route path='/employee/telegram' element={<TelegramConnectPage />} />
        <Route path='/employee/toptracker' element={<TopTrackerConnectPage />} />
        <Route path='/employee/dashboard' element={<EmployeeDashboard />} />
        <Route path='/employee/projects' element={<EmployeeProjectsPage />} />

        <Route path='/employee/onboarding' element={<OnboardingTutorialScreen />} />


        <Route path='/employee/calendar' element={<SchedulerPage />} />

        <Route path='/manager/home' element={<ManagerHomePage />} />
        <Route path='/manager/employees' element={<ManagerEmployeesPage />} />
        <Route path='/manager/projects' element={<ManagerProjectsPage />} />
        <Route path='/manager/dashboard' element={<ManagerDashboard />} />
        <Route path='/manager/create-project' element={<CreateProjectPage />} />





      </Routes>
    </div>
  )
}

export default App;
