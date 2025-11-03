import React, { useState, useEffect } from 'react';
import Sidebar from '../../components/ManagerSidebar';
import EmployeeCard from '../../components/ManagerEmployeeCard';
import { fetchRedFlagsData, fetchNewlyHiredData } from '../../data/mockEmployeeData';
import ManagerHeader from '../../components/ManagerHeader';
import FlagIcon from '@mui/icons-material/Flag';


// Main Component
const ManagerHomePage = () => {
  const [loadingRedFlags, setLoadingRedFlags] = useState(true);
  const [redFlagsError, setRedFlagsError] = useState(null);
  const [redFlagEmployees, setRedFlagEmployees] = useState([]);

  const [loadingNewlyHired, setLoadingNewlyHired] = useState(true);
  const [newlyHiredError, setNewlyHiredError] = useState(null);
  const [newlyHiredEmployees, setNewlyHiredEmployees] = useState([]);

  useEffect(() => {
    const loadRedFlags = async () => {
      try {
        setLoadingRedFlags(true);
        setRedFlagsError(null);
        const data = await fetchRedFlagsData();
        setRedFlagEmployees(data);
      } catch (error) {
        setRedFlagsError(error.message || 'Failed to load red flags data');
      } finally {
        setLoadingRedFlags(false);
      }
    };
    loadRedFlags();
  }, []);

  useEffect(() => {
    const loadNewlyHired = async () => {
      try {
        setLoadingNewlyHired(true);
        setNewlyHiredError(null);
        const data = await fetchNewlyHiredData();
        setNewlyHiredEmployees(data);
      } catch (error) {
        setNewlyHiredError(error.message || 'Failed to load newly hired data');
      } finally {
        setLoadingNewlyHired(false);
      }
    };
    loadNewlyHired();
  }, []);

  return (
    <div className="flex min-h-screen" style={{ backgroundColor: '#ede7f6' }}>
      <Sidebar activeItem="Home" />

      <div className="flex-1 p-8">
        <ManagerHeader />

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">Red Flags <FlagIcon sx={{ color: '#F74949' }} /></h2>
          {loadingRedFlags ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
              <p className="text-indigo-600 mt-4 font-medium">Loading Red Flags...</p>
            </div>
          ) : redFlagsError ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-600 font-medium">{redFlagsError}</p>
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6">
              {redFlagEmployees.map(employee => (
                <EmployeeCard key={employee.id} employee={employee} type="redFlag" />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-3xl font-bold text-indigo-700 mb-6">Newly Hired</h2>
          {loadingNewlyHired ? (
            <div className="text-center py-16">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
              <p className="text-indigo-600 mt-4 font-medium">Loading Newly Hired...</p>
            </div>
          ) : newlyHiredError ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
              <p className="text-red-600 font-medium">{newlyHiredError}</p>
            </div>
          ) : (
            <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-3 justify-items-start">
              {newlyHiredEmployees.map(employee => (
                <EmployeeCard key={employee.id} employee={employee} type="newlyHired" />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ManagerHomePage;