import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 md:p-10 min-h-[80vh]">
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 mb-6">
        <img
          src="https://via.placeholder.com/120"
          alt="Student Profile"
          className="w-28 h-28 rounded-full border-4 border-blue-500 object-cover"
        />
        <div className="text-center md:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">Jane Smith</h1>
          <p className="text-gray-500 mt-1">Grade 10 | Section B</p>
          <p className="text-gray-400 text-sm mt-1">jane.smith@example.com</p>
        </div>
      </div>

      {/* Academic Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
        <div className="bg-gray-50 p-4 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Total Subjects</p>
          <h3 className="text-xl sm:text-2xl font-bold mt-1">8</h3>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Completed Assignments</p>
          <h3 className="text-xl sm:text-2xl font-bold mt-1">15</h3>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg shadow text-center sm:text-left">
          <p className="text-sm text-gray-500">Pending Work</p>
          <h3 className="text-xl sm:text-2xl font-bold mt-1">3</h3>
        </div>
      </div>

      <div className="text-center md:text-left mt-4">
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
