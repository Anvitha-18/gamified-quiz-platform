import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function Login() {
  return <h1>Login Page</h1>;
}

function Register() {
  return <h1>Register Page</h1>;
}

function StudentDashboard() {
  return <h1>Student Dashboard</h1>;
}

function TeacherDashboard() {
  return <h1>Teacher Dashboard</h1>;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;