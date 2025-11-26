import { useState } from "react";

function Announcement() {
  const [announcements, setAnnouncements] = useState([
    { title: "School Annual Day", date: "Nov 30, 2025", description: "The annual day program will be held in the school auditorium at 10 AM.", isNew: true },
    { title: "Parent-Teacher Meeting", date: "Dec 5, 2025", description: "All parents are invited to meet teachers regarding student progress.", isNew: true },
    { title: "Winter Break", date: "Dec 20, 2025", description: "School will be closed for winter break from Dec 20 to Jan 5.", isNew: false },
  ]);

  const markAsRead = (index) => {
    const updated = [...announcements];
    updated[index].isNew = false;
    setAnnouncements(updated);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Announcements</h2>
      
      <ul className="space-y-4">
        {announcements.map((a, index) => (
          <li 
            key={index} 
            className={`bg-gray-50 p-4 rounded-lg shadow flex justify-between items-start ${
              a.isNew ? "border-l-4 border-blue-500" : ""
            }`}
          >
            <div>
              <h3 className="text-lg font-bold text-gray-800">{a.title}</h3>
              <p className="text-gray-500 text-sm">{a.date}</p>
              <p className="text-gray-700 mt-1">{a.description}</p>
            </div>
            {a.isNew && (
              <button
                onClick={() => markAsRead(index)}
                className="ml-4 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition text-sm"
              >
                Mark as Read
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Announcement;
