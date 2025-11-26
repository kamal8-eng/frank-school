function Grades() {
  const grades = [
    { subject: "Mathematics", score: 88 },
    { subject: "English", score: 92 },
    { subject: "Biology", score: 85 },
    { subject: "Chemistry", score: 90 },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">Grades</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-gray-50 rounded-lg">
          <thead>
            <tr>
              <th className="text-left px-4 py-2">Subject</th>
              <th className="text-left px-4 py-2">Score</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g, index) => (
              <tr key={index} className="border-t">
                <td className="px-4 py-2">{g.subject}</td>
                <td className="px-4 py-2">{g.score}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Grades;
