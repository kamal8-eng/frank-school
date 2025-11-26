function Dashboard() {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Dashboard</h2>
      <p className="text-gray-500 mb-6">Welcome back, Jane Smith 👋</p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-gray-50 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500">Total Subjects</p>
          <h3 className="text-3xl font-bold mt-2">8</h3>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500">Completed Tasks</p>
          <h3 className="text-3xl font-bold mt-2">15</h3>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500">Pending Work</p>
          <h3 className="text-3xl font-bold mt-2">3</h3>
        </div>
        <div className="bg-gray-50 p-6 rounded-lg shadow">
          <p className="text-sm text-gray-500">Average Score</p>
          <h3 className="text-3xl font-bold mt-2">82%</h3>
        </div>
      </div>

      <div className="bg-gray-50 p-6 rounded-lg shadow">
        <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
        <ul className="space-y-3 text-gray-700">
          <li>
            Mathematics Assignment Submitted - <span className="text-gray-400">Today</span>
          </li>
          <li>
            English Test Result Released - <span className="text-gray-400">Yesterday</span>
          </li>
          <li>
            New Biology Materials Uploaded - <span className="text-gray-400">2 days ago</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
