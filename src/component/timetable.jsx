function Timetable() {
  const timetable = [
    { day: 'Monday', schedule: ['Mathematics', 'English', 'Biology', 'Physics'] },
    { day: 'Tuesday', schedule: ['Chemistry', 'Mathematics', 'History', 'English'] },
    { day: 'Wednesday', schedule: ['Physics', 'Biology', 'Mathematics', 'Art'] },
    { day: 'Thursday', schedule: ['English', 'Chemistry', 'Physical Education', 'Mathematics'] },
    { day: 'Friday', schedule: ['Biology', 'Physics', 'English', 'Computer Science'] },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Timetable</h2>
      <div className="space-y-4">
        {timetable.map((day, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg shadow">
            <h3 className="font-bold mb-2">{day.day}</h3>
            <ul className="list-disc list-inside">
              {day.schedule.map((subject, i) => (
                <li key={i}>{subject}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timetable;
