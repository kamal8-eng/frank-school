function Announcements() {
  const announcements = [
    { title: "School Closed", date: "2025-11-26", content: "School will be closed on Friday for maintenance." },
    { title: "Exam Schedule Released", date: "2025-11-25", content: "Check your dashboard for the upcoming exam timetable." },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Announcements</h2>
      <ul className="space-y-4">
        {announcements.map((a, index) => (
          <li key={index} className="bg-gray-50 p-4 rounded-lg shadow">
            <h3 className="font-semibold text-gray-800">{a.title}</h3>
            <p className="text-gray-400 text-sm mb-2">{a.date}</p>
            <p className="text-gray-700">{a.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Announcements;
