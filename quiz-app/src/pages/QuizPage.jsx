// import ResultPage from "./ResultPage";
// import { useState } from "react";

// const questions = [
//   {
//     question: "What is React?",
//     options: ["Library", "Language", "Database", "Server"],
//     correctAnswer: "Library",
//   },
//   {
//     question: "What is useState?",
//     options: ["Hook", "Component", "API", "Database"],
//     correctAnswer: "Hook",
//   },
// ];

// export default function QuizPage() {
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [selected, setSelected] = useState(null);
//   const [score, setScore] = useState(0);
//   const [showResult, setShowResult] = useState(false);

//   const handleNext = () => {
//     if (selected === questions[currentQuestion].correctAnswer) {
//       setScore(score + 1);
//     }

//     const nextQuestion = currentQuestion + 1;

//     if (nextQuestion < questions.length) {
//       setCurrentQuestion(nextQuestion);
//       setSelected(null);
//     } else {
//       setShowResult(true);
//     }
//   };

//   // ✅ SHOW RESULT PAGE
//   if (showResult) {
//     return <ResultPage score={score} total={questions.length} />;
//   }

//   return (
//     <div>
//       <h2>
//         Question {currentQuestion + 1} of {questions.length}
//       </h2>

//       <h3>{questions[currentQuestion].question}</h3>

//       {questions[currentQuestion].options.map((option, index) => (
//         <div key={index}>
//           <button onClick={() => setSelected(option)}>
//             {option}
//           </button>
//         </div>
//       ))}

//       <br />

//       <button onClick={handleNext} disabled={!selected}>
//         Next
//       </button>
//     </div>
//   );
// }

import ResultPage from "./ResultPage";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const questions = [
  {
    question: "What is React?",
    options: ["Library", "Language", "Database", "Server"],
    correctAnswer: "Library",
  },
  {
    question: "What is useState?",
    options: ["Hook", "Component", "API", "Database"],
    correctAnswer: "Hook",
  },
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const quizTitle = location.state?.quizTitle || "Quiz";

  const handleNext = () => {
    if (selected === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;

    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div>
        <ResultPage score={score} total={questions.length} />
        <button onClick={() => navigate("/student")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2>{quizTitle}</h2>

      <h3>
        Question {currentQuestion + 1} of {questions.length}
      </h3>

      <h4>{questions[currentQuestion].question}</h4>

      {questions[currentQuestion].options.map((option, index) => (
        <div key={index}>
          <button onClick={() => setSelected(option)}>
            {option}
          </button>
        </div>
      ))}

      <br />

      <button onClick={handleNext} disabled={!selected}>
        Next
      </button>
    </div>
  );
}