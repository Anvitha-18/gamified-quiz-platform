// import { useNavigate } from "react-router-dom";

// import { useAuth } from "../context/AuthContext";
// export default function StudentDashboard() {
//     const { currentUser, userRole, logout } = useAuth();
// //   const navigate = useNavigate();

//   const handleLogout = async () => {
//     await logout();
//     // navigate("/"); // back to login
//   };
//   return (<div style={{ padding: "30px" }}>
//       <h1>🎓 Student Dashboard</h1>

//       <hr />

//       <h3>Welcome 👋</h3>
//       <p><strong>Email:</strong> {currentUser?.email}</p>
//       <p><strong>Role:</strong> {userRole}</p>

//       <hr />

//       <div style={{ marginTop: "20px" }}>
//         <button onClick={handleLogout}>
//           Logout
//         </button>
//       </div>
//     </div>);
// }
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const StudentDashboard = ({ quizzes }) => {
//   const { currentUser, userRole, logout } = useAuth();

//   const [points, setPoints] = useState(0);
//   const [recentScores, setRecentScores] = useState([]);

//   const navigate = useNavigate();
//   const studentName = currentUser?.email || "Student";

//   // Navigate to quiz page
//   const startQuiz = (quizId) => {
//     navigate(`/quiz/${quizId}`, { state: { studentName } });
//   };

//   // Logout
//   const handleLogout = async () => {
//     await logout();
//     navigate("/"); // redirect to login
//   };

//   // Badge logic
//   const getBadge = () => {
//     if (points >= 500) return "🥇 Gold";
//     if (points >= 300) return "🥈 Silver";
//     if (points >= 100) return "🥉 Bronze";
//     return "No Badge Yet";
//   };

//   return (
//     <div style={{ padding: "30px" }}>
//       <h1>🎓 Student Dashboard</h1>

//       <hr />

//       <h3>Welcome 👋</h3>
//       <p><strong>Email:</strong> {currentUser?.email}</p>
//       <p><strong>Role:</strong> {userRole}</p>

//       <hr />

//       <p><b>Points:</b> {points}</p>
//       <p><b>Badge:</b> {getBadge()}</p>

//       <hr />

//       <h3>Available Quizzes</h3>

//       {quizzes?.length === 0 ? (
//         <p>No quizzes available.</p>
//       ) : (
//         quizzes?.map((q) => (
//           <div
//             key={q.id}
//             style={{
//               marginBottom: "10px",
//               border: "1px solid #ccc",
//               padding: "10px",
//               borderRadius: "5px",
//             }}
//           >
//             <p><b>{q.title}</b></p>
//             <button
//               onClick={() => startQuiz(q.id)}
//               style={{
//                 padding: "5px 10px",
//                 cursor: "pointer",
//                 backgroundColor: "#222",
//                 color: "white",
//                 border: "none",
//                 borderRadius: "5px",
//               }}
//             >
//               Start Quiz
//             </button>
//           </div>
//         ))
//       )}

//       <hr />

//       <h3>Recent Scores</h3>

//       {recentScores.length === 0 ? (
//         <p>No recent scores yet.</p>
//       ) : (
//         recentScores.map((r, index) => (
//           <p key={index}>
//             {r.quizTitle}: {r.score} points
//           </p>
//         ))
//       )}

//       <hr />

//       <button onClick={handleLogout}>
//         Logout
//       </button>
//     </div>
//   );
// };

// export default StudentDashboard;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const sampleQuizzes = [
  { id: 1, title: "React Basics" },
  { id: 2, title: "JavaScript Fundamentals" },
];

export default function StudentDashboard() {
  const { currentUser, userRole ,logout} = useAuth();
  const navigate = useNavigate();

  const [quizzes] = useState(sampleQuizzes);
  const [takenQuizzes, setTakenQuizzes] = useState([]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/"); // redirect to login page
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const attendQuiz = (quiz) => {
    navigate("/quiz", { state: { quizTitle: quiz.title } });
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🎓 Student Dashboard</h1>

      <hr />

      {/* STUDENT DETAILS */}
      <h3>👤 Student Details</h3>
      <p><strong>Email:</strong> {currentUser?.email}</p>
      <p><strong>Role:</strong> {userRole}</p>

      <hr />

      {/* AVAILABLE QUIZZES */}
      <h3>📝 Available Quizzes</h3>

      {quizzes.map((quiz) => (
        <div
          key={quiz.id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
          }}
        >
          <h4>{quiz.title}</h4>
          <button onClick={() => attendQuiz(quiz)}>
            Attend Quiz
          </button>
        </div>
      ))}

      <hr />

      {/* QUIZZES TAKEN */}
      <h3>✅ Quizzes Taken</h3>

      {takenQuizzes.length === 0 ? (
        <p>No quizzes taken yet.</p>
      ) : (
        takenQuizzes.map((quiz, index) => (
          <p key={index}>{quiz}</p>
        ))
      )}

       <button
        onClick={handleLogout}
        style={{
          padding: "8px 15px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>
      
    </div>
  );
}