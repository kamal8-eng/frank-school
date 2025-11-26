import { useState } from "react";

function Assignments() {
  const [assignments, setAssignments] = useState([
    { subject: "Mathematics", title: "Algebra Homework", due: "2025-11-26", status: "Pending" },
    { subject: "English", title: "Essay on Shakespeare", due: "2025-11-25", status: "Completed" },
    { subject: "Biology", title: "Lab Report", due: "2025-11-27", status: "Pending" },
    { subject: "Chemistry", title: "Periodic Table Quiz", due: "2025-11-24", status: "Pending" }, // overdue
  ]);

  const isOverdue = (dueDate, status) => {
    const today = new Date();
    const due = new Date(dueDate);
    return status !== "Completed" && due < today;
  };

  const markCompleted = (index) => {
    const updated = [...assignments];
    updated[index].status = "Completed";
    setAssignments(updated);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Assignments</h2>
      <ul className="space-y-4">
        {assignments.map((a, index) => {
          const overdue = isOverdue(a.due, a.status);
          return (
            <li
              key={index}
              className={`bg-gray-50 p-4 rounded-lg shadow flex justify-between items-center ${
                overdue ? "border-l-4 border-red-500" : ""
              }`}
            >
              <div>
                <h3 className="font-bold text-gray-800">{a.title}</h3>
                <p className="text-gray-500 text-sm">{a.subject}</p>
                <p className="text-gray-500 text-sm">Due: {a.due}</p>
              </div>
              <div className="flex items-center space-x-4">
                <span
                  className={`font-semibold ${
                    a.status === "Completed" ? "text-green-500" : overdue ? "text-red-500" : "text-yellow-500"
                  }`}
                >
                  {a.status}
                </span>
                {a.status !== "Completed" && (
                  <button
                    onClick={() => markCompleted(index)}
                    className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default Assignments;
