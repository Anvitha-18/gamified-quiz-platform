import { useState } from "react";

const StudentDashboard = () => {
  const [quizzesAttempted, setQuizzesAttempted] = useState(0);
  const [points, setPoints] = useState(0);
  const [recentScores, setRecentScores] = useState([]);

  const getBadge = () => {
    if (points >= 500) return "🥇 Gold";
    if (points >= 300) return "🥈 Silver";
    if (points >= 100) return "🥉 Bronze";
    return "No Badge Yet";
  };

  const startQuiz = () => {
    const newScore = Math.floor(Math.random() * 100);

    setRecentScores([...recentScores, newScore]);
    setQuizzesAttempted(quizzesAttempted + 1);
    setPoints(points + newScore);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎓 Student Dashboard</h2>

      <p><b>Quizzes Attempted:</b> {quizzesAttempted}</p>
      <p><b>Total Points:</b> {points}</p>
      <p><b>Badge:</b> {getBadge()}</p>

      <h3>Recent Scores</h3>
      <ul>
        {recentScores.length === 0 ? (
          <p>No quizzes attempted yet.</p>
        ) : (
          recentScores.map((score, index) => (
            <li key={index}>{score} points</li>
          ))
        )}
      </ul>

      <button
        onClick={startQuiz}
        style={{ padding: "10px 15px", marginTop: "10px", cursor: "pointer" }}
      >
        Start Quiz
      </button>
    </div>
  );
};

export default StudentDashboard;