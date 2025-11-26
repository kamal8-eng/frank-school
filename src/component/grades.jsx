function Grades() {
  const grades = [
    { subject: 'Mathematics', grade: 'A' },
    { subject: 'English', grade: 'B+' },
    { subject: 'Biology', grade: 'A-' },
    { subject: 'Chemistry', grade: 'B' },
    { subject: 'Physics', grade: 'A' },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Grades</h2>
      <ul className="space-y-4">
        {grades.map((g, index) => (
          <li key={index} className="bg-gray-50 p-4 rounded-lg shadow flex justify-between">
            <span>{g.subject}</span>
            <span className="font-bold">{g.grade}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Grades;
