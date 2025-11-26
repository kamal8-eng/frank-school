import { Outlet, Link } from 'react-router-dom';
import { useState } from 'react';

function Header() {
  const menuItems = [
    { name: 'Dashboard', path: '/' },
    { name: 'Profile', path: '/profile' },
    { name: 'Assignments', path: '/assignments' },
    { name: 'Grades', path: '/grades' },
    { name: 'Timetable', path: '/timetable' },
    { name: 'Announcements', path: '/announcement' },
    { name: 'Attendance', path: '/attendance' },
    { name: 'Quizzes', path: '/quizzes' },
    { name: 'Contact', path: '/contact' },
  ];

  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Top Nav */}
      <header className="bg-[#2f80ed] text-white px-6 py-4 flex justify-between items-center md:hidden">
        <h1 className="text-xl font-bold">Frank School Portal</h1>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="focus:outline-none text-white"
        >
          ☰
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`bg-[#1e293b] text-white w-64 p-6 shadow-lg md:min-h-screen md:block fixed md:relative z-50 h-full transform md:translate-x-0 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <h2 className="text-lg font-semibold mb-6 md:mb-10 tracking-wide">Student Menu</h2>
        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li
              key={item.path}
              className="p-3 rounded-lg hover:bg-slate-700 transition cursor-pointer text-center md:text-left"
            >
              <Link to={item.path} onClick={() => setSidebarOpen(false)}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Page content */}
      <main className="flex-1 p-4 sm:p-6 md:p-10 ml-0 md:ml-64">
        <Outlet />
      </main>
    </div>
  );
}

export default Header;
