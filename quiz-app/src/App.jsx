// // import { useState } from 'react'

// import './App.css'

// function App() {
  

//   return (
//     <>
      
//     </>
//   )
// }

// export default App
// import { useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import {Routes,Route} from 'react-router-dom'
import './App.css'



function App() {

  

  return (
    <>
    
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/teacher" element={<ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>} />
    </Routes>
    
    </>
  )

}

export default App;
