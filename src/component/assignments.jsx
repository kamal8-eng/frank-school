function Assignments() {
  const assignments = [
    { title: "Math Homework 1", subject: "Mathematics", due: "2025-11-26", status: "Pending" },
    { title: "English Essay", subject: "English", due: "2025-11-25", status: "Completed" },
    { title: "Biology Lab Report", subject: "Biology", due: "2025-11-27", status: "Pending" },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Assignments</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {assignments.map((a, index) => (
          <div key={index} className={`p-4 rounded-lg shadow ${a.status === "Pending" ? "border-l-4 border-yellow-500" : "border-l-4 border-green-500"}`}>
            <h3 className="font-semibold text-gray-800">{a.title}</h3>
            <p className="text-gray-500 text-sm">{a.subject}</p>
            <p className="text-gray-400 text-sm">Due: {a.due}</p>
            <p className={`font-semibold mt-2 ${a.status === "Pending" ? "text-yellow-600" : "text-green-600"}`}>{a.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assignments;
