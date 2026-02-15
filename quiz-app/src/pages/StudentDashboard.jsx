
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getQuizzes } from "../firebase/firestore";

// const sampleQuizzes = [
//   { id: 1, title: "React Basics" },
//   { id: 2, title: "JavaScript Fundamentals" },
// ];

export default function StudentDashboard() {
  const { currentUser, userRole ,logout} = useAuth();
  const navigate = useNavigate();

  // const [quizzes] = useState(sampleQuizzes);
  const [quizzes, setQuizzes] = useState([]);
  // const [takenQuizzes, setTakenQuizzes] = useState([]);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/"); // redirect to login page
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  // const attendQuiz = (quiz) => {
  //   navigate("/quiz", { state: { quizTitle: quiz.title } });
  // };
  useEffect(() => {
  const fetchQuizzes = async () => {
    const quizList = await getQuizzes();
    setQuizzes(quizList);
  };

  fetchQuizzes();
}, []);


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
          <button onClick={() => navigate(`/quiz/${quiz.id}`)}>
            Attend Quiz
          </button>
        </div>
      ))}

      <hr />

      {/* QUIZZES TAKEN */}
      {/* <h3>✅ Quizzes Taken</h3>

      {takenQuizzes.length === 0 ? (
        <p>No quizzes taken yet.</p>
      ) : (
        takenQuizzes.map((quiz, index) => (
          <p key={index}>{quiz}</p>
        ))
      )} */}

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