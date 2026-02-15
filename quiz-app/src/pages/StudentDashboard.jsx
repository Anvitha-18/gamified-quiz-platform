import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const StudentDashboard = ({ quizzes, setAttempts }) => {
  const [points, setPoints] = useState(0);
  const [recentScores, setRecentScores] = useState([]);
  const navigate = useNavigate();
  const studentName = "Student1"; // You can make this dynamic later

  // Navigate to quiz page
  const startQuiz = (quizId) => {
    // Pass only serializable data (studentName)
    navigate(`/quiz/${quizId}`, { state: { studentName } });
  };

  // Calculate badge based on points
  const getBadge = () => {
    if (points >= 500) return "🥇 Gold";
    if (points >= 300) return "🥈 Silver";
    if (points >= 100) return "🥉 Bronze";
    return "No Badge Yet";
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎓 Student Dashboard</h2>

      <p>
        <b>Points:</b> {points}
      </p>
      <p>
        <b>Badge:</b> {getBadge()}
      </p>

      <h3>Available Quizzes</h3>
      {quizzes.length === 0 ? (
        <p>No quizzes available.</p>
      ) : (
        quizzes.map((q) => (
          <div
            key={q.id}
            style={{
              marginBottom: "10px",
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <p>
              <b>{q.title}</b>
            </p>
            <button
              onClick={() => startQuiz(q.id)}
              style={{
                padding: "5px 10px",
                cursor: "pointer",
                backgroundColor: "#222",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Start Quiz
            </button>
          </div>
        ))
      )}

      <h3>Recent Scores</h3>
      {recentScores.length === 0 ? (
        <p>No recent scores yet.</p>
      ) : (
        recentScores.map((r, index) => (
          <p key={index}>
            {r.quizTitle}: {r.score} points
          </p>
        ))
      )}
    </div>
  );
};

export default StudentDashboard;

