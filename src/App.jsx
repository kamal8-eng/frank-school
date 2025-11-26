import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './component/header';
import Dashboard from './component/dashboard';
import Profile from './component/profile';
import Assignments from './component/assignments';
import Grades from './component/grades';
import Timetable from './component/timetable';
import Contact from './component/contact';
import Announcement from './component/announcement';
import Attendance from './component/attendance';
import Quizzez from './component/quizzez';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Header />}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="grades" element={<Grades />} />
          <Route path="timetable" element={<Timetable />} />
          <Route path="contact" element={<Contact />} />
          <Route path="announcement" element={<Announcement />} />
          <Route path="attendance" element={<Attendance/>} />
          <Route path="quizzez" element={<Quizzez/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
