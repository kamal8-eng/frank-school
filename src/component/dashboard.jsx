import { useState } from "react";

function Dashboard() {
  const attendanceRecords = {
    "2025-11-26": [
      { name: "Jane Smith", status: "Present" },
      { name: "John Doe", status: "Absent" },
      { name: "Mary Johnson", status: "Late" },
    ],
    "2025-11-25": [
      { name: "Jane Smith", status: "Late" },
      { name: "John Doe", status: "Present" },
      { name: "Mary Johnson", status: "Present" },
    ],
  };

  const [studentName] = useState("Jane Smith");

  let totalDays = 0, present = 0, absent = 0, late = 0;

  Object.values(attendanceRecords).forEach(dayRecords => {
    const record = dayRecords.find(r => r.name === studentName);
    if (record) {
      totalDays++;
      if (record.status === "Present") present++;
      else if (record.status === "Absent") absent++;
      else if (record.status === "Late") late++;
    }
  });

  const attendancePercentage = totalDays ? Math.round((present / totalDays) * 100) : 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">Dashboard</h2>
      <p className="text-gray-500 mb-4 sm:mb-6">Welcome back, {studentName} 👋</p>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-10">
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Total Subjects</p>
          <h3 className="text-2xl sm:text-3xl font-bold mt-1">8</h3>
        </div>
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Completed Tasks</p>
          <h3 className="text-2xl sm:text-3xl font-bold mt-1">15</h3>
        </div>
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Pending Work</p>
          <h3 className="text-2xl sm:text-3xl font-bold mt-1">3</h3>
        </div>
        <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Attendance</p>
          <h3 className="text-2xl sm:text-3xl font-bold mt-1">{attendancePercentage}%</h3>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-gray-50 p-4 sm:p-6 rounded-lg shadow">
        <h3 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Recent Activity</h3>
        <ul className="space-y-2 sm:space-y-3 text-gray-700">
          <li>Mathematics Assignment Submitted - <span className="text-gray-400">Today</span></li>
          <li>English Test Result Released - <span className="text-gray-400">Yesterday</span></li>
          <li>New Biology Materials Uploaded - <span className="text-gray-400">2 days ago</span></li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
