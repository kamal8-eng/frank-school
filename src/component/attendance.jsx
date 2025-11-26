function Attendance() {
  const records = [
    { date: "2025-11-26", status: "Present" },
    { date: "2025-11-25", status: "Absent" },
    { date: "2025-11-24", status: "Late" },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Attendance</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-50 rounded-lg">
          <thead>
            <tr>
              <th className="px-4 py-2 text-left">Date</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2">{r.date}</td>
                <td className={`px-4 py-2 font-semibold ${r.status === "Present" ? "text-green-600" : r.status === "Absent" ? "text-red-600" : "text-yellow-600"}`}>
                  {r.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;
