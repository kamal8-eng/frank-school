import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-lg shadow-md p-6 min-h-[80vh]">
      <div className="flex items-center space-x-6 mb-8">
        <img
          src="https://via.placeholder.com/120"
          alt="Student Profile"
          className="w-28 h-28 rounded-full border-4 border-blue-500 object-cover"
        />
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Jane Smith</h1>
          <p className="text-gray-500 mt-1">Grade 10 | Section B</p>
          <p className="text-gray-400 text-sm mt-1">jane.smith@example.com</p>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-lg font-bold mb-1">Roll Number</h3>
          <p>10234</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">Date of Birth</h3>
          <p>15th March 2008</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">Parent / Guardian</h3>
          <p>Mr. John Smith</p>
        </div>
        <div>
          <h3 className="text-lg font-bold mb-1">Contact Number</h3>
          <p>+123 456 7890</p>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Academic Info</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-500">Total Subjects</p>
            <h3 className="text-2xl font-bold mt-1">8</h3>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-500">Completed Assignments</p>
            <h3 className="text-2xl font-bold mt-1">15</h3>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg shadow">
            <p className="text-sm text-gray-500">Pending Work</p>
            <h3 className="text-2xl font-bold mt-1">3</h3>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">Recent Activity</h2>
        <ul className="space-y-3 text-gray-700">
          <li>
            Submitted Mathematics Assignment - <span className="text-gray-400">Today</span>
          </li>
          <li>
            Received English Test Result - <span className="text-gray-400">Yesterday</span>
          </li>
          <li>
            New Biology Notes Uploaded - <span className="text-gray-400">2 days ago</span>
          </li>
        </ul>
      </div>

      <div className="text-center mt-6">
        <button
          onClick={() => navigate('/contact')}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Contact School Admin
        </button>
      </div>
    </div>
  );
}

export default Profile;
