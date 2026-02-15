import { Routes, Route } from "react-router-dom";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

function App() {
  return (
    <div>
      {/* Routes only, no navigation bar */}
      <Routes>
        <Route path="/" element={<StudentDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
      </Routes>
    </div>
  );
}

export default App;