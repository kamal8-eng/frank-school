import { useState } from "react";

function Attendance() {
  const loggedInStudent = "Jane Smith"; 

  const attendanceRecords = {
    "2025-11-26": [
      { name: "Jane Smith", status: "Present" },
      { name: "John Doe", status: "Absent" },
      { name: "Mary Johnson", status: "Late" },
      { name: "Alex Brown", status: "Present" },
      { name: "Emily Davis", status: "Present" },
      { name: "Michael Wilson", status: "Absent" },
    ],
    "2025-11-25": [
      { name: "Jane Smith", status: "Late" },
      { name: "John Doe", status: "Present" },
      { name: "Mary Johnson", status: "Present" },
      { name: "Alex Brown", status: "Present" },
      { name: "Emily Davis", status: "Absent" },
      { name: "Michael Wilson", status: "Present" },
    ],
    "2025-11-24": [
      { name: "Jane Smith", status: "Absent" },
      { name: "John Doe", status: "Present" },
      { name: "Mary Johnson", status: "Present" },
      { name: "Alex Brown", status: "Late" },
      { name: "Emily Davis", status: "Present" },
      { name: "Michael Wilson", status: "Present" },
    ],
  };

  const [selectedDate, setSelectedDate] = useState("2025-11-26");

  const getStatusColor = (status) => {
    if (status === "Present") return "text-green-500";
    if (status === "Absent") return "text-red-500";
    if (status === "Late") return "text-yellow-500";
    return "";
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Class Attendance</h2>

      <div className="mb-6">
        <label className="mr-4 font-semibold text-gray-700">Select Date:</label>
        <select
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          {Object.keys(attendanceRecords).map((date) => (
            <option key={date} value={date}>
              {date}
            </option>
          ))}
        </select>
      </div>

      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-4 py-2 text-left">Student Name</th>
            <th className="border px-4 py-2 text-left">Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceRecords[selectedDate].map((a, index) => (
            <tr
              key={index}
              className={`hover:bg-gray-50 ${
                a.name === loggedInStudent ? "bg-blue-50 font-semibold" : ""
              }`}
            >
              <td className="border px-4 py-2">{a.name}</td>
              <td className={`border px-4 py-2 ${getStatusColor(a.status)}`}>
                {a.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;
