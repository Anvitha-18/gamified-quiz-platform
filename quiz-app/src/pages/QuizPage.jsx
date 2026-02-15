import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

const QuizPage = ({ quizzes, setAttempts }) => {
  const { id } = useParams(); // quiz ID from URL
  const navigate = useNavigate();
  const { state } = useLocation();

  // Find quiz by ID
  const quiz = quizzes.find((q) => q.id === parseInt(id));

  // If quiz is not found, show a message
  if (!quiz) return <p style={{ padding: "20px" }}>Quiz not found!</p>;

  // Student info and dashboard state (passed via navigate state)
  const studentName = state?.studentName || "Student1";
  const setPoints = state?.setPoints || (() => {});
  const setRecentScores = state?.setRecentScores || (() => {});
  const setAttemptsState = state?.setAttempts || setAttempts || (() => {});

  // Store selected answers
  const [answers, setAnswers] = useState(Array(quiz.questions.length).fill(""));

  // Handle option select
  const handleChange = (qIndex, value) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = value;
    setAnswers(newAnswers);
  };

  // Submit quiz
  const handleSubmit = () => {
    let score = 0;

    // Calculate detailed results
    const detailedResults = quiz.questions.map((q, i) => {
      const correct = q.correctAnswer === answers[i];
      if (correct) score += 10; // Each question = 10 points
      return { question: q.question, answered: answers[i], correct };
    });

    // Store attempt
    setAttemptsState((prev) => [
      ...prev,
      { studentName, quizTitle: quiz.title, score, detailedResults },
    ]);

    // Update dashboard points & recent scores
    setPoints((prev) => prev + score);
    setRecentScores((prev) => [...prev, { quizTitle: quiz.title, score }]);

    // Go back to student dashboard
    navigate("/");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>{quiz.title}</h2>

      {quiz.questions.map((q, i) => (
        <div
          key={i}
          style={{
            marginBottom: "20px",
            borderBottom: "1px solid #ccc",
            paddingBottom: "10px",
          }}
        >
          <p>
            <b>Q{i + 1}:</b> {q.question}
          </p>
          {q.options.map((opt, idx) => (
            <label key={idx} style={{ display: "block", marginBottom: "5px" }}>
              <input
                type="radio"
                name={`question-${i}`}
                value={opt}
                checked={answers[i] === opt}
                onChange={() => handleChange(i, opt)}
                style={{ marginRight: "5px" }}
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 15px",
          cursor: "pointer",
          backgroundColor: "#222",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Submit Quiz
      </button>
    </div>
  );
};

export default QuizPage;