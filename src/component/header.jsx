import { Outlet, Link, useLocation } from 'react-router-dom';

function Header() {
  const location = useLocation();
const menuItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Profile', path: '/profile' },
  { name: 'Assignments', path: '/assignments' },
  { name: 'Grades', path: '/grades' },
  { name: 'Timetable', path: '/timetable' },
  { name: 'Announcements', path: '/announcement' },
  { name: 'Attendance', path: '/attendance' },
  {name: 'Quizzez', path: 'quizzez'}
];

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-[#2f80ed] text-white px-10 py-5 flex justify-between items-center shadow-md">
        <h1 className="text-3xl font-bold tracking-wide">Frank School Portal</h1>
        <div className="text-sm font-medium opacity-90">Student Panel</div>
      </header>

      <div className="flex">
        <aside className="w-64 bg-[#1e293b] text-white min-h-screen p-6 shadow-lg">
          <h2 className="text-lg font-semibold mb-10 tracking-wide">Student Menu</h2>
          <ul className="space-y-3">
            {menuItems.map(item => (
              <li
                key={item.name}
                className={`p-3 rounded-lg cursor-pointer ${
                  location.pathname === item.path ? 'bg-slate-700' : 'hover:bg-slate-700 transition'
                }`}
              >
                <Link to={item.path}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default Header;
