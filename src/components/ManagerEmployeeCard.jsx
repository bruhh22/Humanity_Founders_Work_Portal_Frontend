import React from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';

const EmployeeCard = ({ employee, type }) => {
    const isRedFlag = type === 'redFlag';

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm relative hover:shadow-md transition-shadow ">
            {/* Status Icon for Newly Hired */}
            {type === 'newlyHired' && (
                <div className="absolute top-4 right-4">
                    {employee.hasAlert ? (
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                            <AlertCircle className="text-red-500" size={20} />
                        </div>
                    ) : (
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                            <CheckCircle className="text-green-500" size={20} />
                        </div>
                    )}
                </div>
            )}

            {/* Employee Info */}
            <div className="flex items-start gap-4 mb-4">
                <img
                    src={employee.profilePictureUrl}
                    alt={employee.name}
                    className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[16px] text-gray-900 truncate">{employee.name}</h3>
                    <p className=" text-[16px] text-gray-600">ID : {employee.employeeId}</p>
                    <div className="flex gap-2 mt-2 flex-col">
                        <span className={`text-[12px] px-2 py-1 rounded-2xl text-white ${employee.status === 'Paid' ? 'bg-[#6AC47E]' : 'bg-[#FF9748]'
                            // employee.status === 'Unpaid' ? 'bg-orange-100 text-orange-700' :
                            //     'bg-green-100 text-green-700'
                            }`}>
                            {employee.status}
                        </span>
                        <span className="text-[12px] px-2 py-1 rounded-2xl bg-[#AFAFAF] text-white">
                            {employee.designation}
                        </span>
                    </div>


                    {/* Projects or Joining Date */}
                    {isRedFlag ? (
                        <p className="text-[14px] text-gray-700 mb-3 mt-5">
                            Projects assigned : <span className="font-semibold">{employee.projectsAssigned}</span>
                        </p>
                    ) : (
                        <p className="text-[14px] text-gray-700 mb-3 mt-5">
                            Joining Date : <span className="font-semibold">{employee.joiningDate}</span>
                        </p>
                    )}
                </div>
            </div>

            {/* Warning Message */}
            {isRedFlag && employee.warning && (
                <p className="text-[14px] text-[#FF2F2F] mb-4 leading-snug break-words whitespace-normal ">
                    {employee.warning}
                </p>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 ">
                <button className="flex items-center bg-[#664FAB] hover:bg-indigo-700 text-white text-[14px] py-[3px] px-[19px] rounded-2xl transition-colors font-medium">
                    Send mail
                </button>
                <button className="flex items-center bg-[#664FAB] hover:bg-indigo-700 text-white text-[14px] py-[3px] px-[19px] rounded-2xl transition-colors font-medium ">
                    Schedule task
                </button>
            </div >
        </div >
    );
};

export default EmployeeCard;