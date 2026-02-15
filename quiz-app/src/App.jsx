import React,{ useState} from "react";
import { Routes, Route } from "react-router-dom";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import QuizPage from "./pages/QuizPage"; // Make sure this import exists

function App() {
  const [quizzes, setQuizzes] = useState([
    {
      id: 1,
      title: "Math Quiz 1",
      questions: [
        { question: "2 + 2 = ?", options: ["2", "3", "4", "5"], correctAnswer: "4" },
        { question: "5 - 3 = ?", options: ["1", "2", "3", "4"], correctAnswer: "2" }
      ]
    },
    {
      id: 2,
      title: "Science Quiz 1",
      questions: [
        { question: "Water freezes at ___°C", options: ["0", "32", "100", "-1"], correctAnswer: "0" },
        { question: "Sun rises from?", options: ["East", "West", "North", "South"], correctAnswer: "East" }
      ]
    }
  ]);
  const [attempts, setAttempts] = useState([]);

  return (
    <Routes>
      <Route
        path="/"
        element={<StudentDashboard quizzes={quizzes} setAttempts={setAttempts} />}
      />
      <Route
        path="/teacher"
        element={<TeacherDashboard quizzes={quizzes} setQuizzes={setQuizzes} attempts={attempts} />}
      />
      <Route
        path="/quiz/:id"
        element={<QuizPage quizzes={quizzes} setAttempts={setAttempts} />}
      />
    </Routes>
  );
}

export default App;