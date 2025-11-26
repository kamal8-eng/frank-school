function Timetable() {
  const timetable = [
    { day: "Monday", classes: ["Math", "English", "Biology"] },
    { day: "Tuesday", classes: ["Chemistry", "Math", "History"] },
    { day: "Wednesday", classes: ["English", "Biology", "Math"] },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Timetable</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
        {timetable.map((day, index) => (
          <div key={index} className="bg-gray-50 p-4 rounded-lg shadow">
            <h3 className="font-semibold text-gray-800 mb-2">{day.day}</h3>
            <ul className="space-y-1">
              {day.classes.map((cls, idx) => (
                <li key={idx} className="text-gray-500">{cls}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Timetable;
