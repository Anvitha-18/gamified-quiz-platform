import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useState ,useEffect} from "react";
import { useAuth } from "../context/AuthContext";



export default function TeacherDashboard() {
  const { currentUser, userRole, logout } = useAuth();

  const [quizTitle, setQuizTitle] = useState("");
  const [questionCount, setQuestionCount] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [attempts, setAttempts] = useState([]);
  
  // When clicking Create Quiz
  const handleCreateQuiz = () => {
    if (!quizTitle || questionCount <= 0) return;

    const emptyQuestions = Array.from({ length: questionCount }, () => ({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: "",
    }));

    setQuestions(emptyQuestions);
    setShowForm(true);
  };

  // Handle question change
  const handleQuestionChange = (index, field, value) => {
    const updated = [...questions];
    updated[index][field] = value;
    setQuestions(updated);
  };

  // Handle option change
  const handleOptionChange = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  // Save Quiz
  const handleSaveQuiz = async () => {
  if (!quizTitle || questions.length === 0) return;

  try {
    await addDoc(collection(db, "quizzes"), {
      title: quizTitle,
      questions: questions,
      createdAt: new Date(),
      createdBy: currentUser.uid
    });

    alert("Quiz Created Successfully!");

    setQuizTitle("");
    setQuestionCount(0);
    setQuestions([]);
    setShowForm(false);

    fetchQuizzes();
  } catch (error) {
    console.error("Error adding quiz:", error);
  }
};

  const handleLogout = async () => {
    await logout();
  };
const fetchQuizzes = async () => {
    const snapshot = await getDocs(collection(db, "quizzes"));

    const quizList = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setQuizzes(quizList);
  };
  useEffect(() => {
  fetchQuizzes();
}, []);
const fetchAttempts = async () => {
  const snapshot = await getDocs(collection(db, "attempts"));

  const attemptList = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  setAttempts(attemptList);
};
useEffect(() => {
  const loadData = async () => {
    await fetchQuizzes();
    await fetchAttempts();
  };

  loadData();
}, []);

  return (

    <div style={{ padding: "30px" }}>
      <h1>👩‍🏫 Teacher Dashboard</h1>

      <hr />

      <h3>👤 Teacher Details</h3>
      <p><strong>Email:</strong> {currentUser?.email}</p>
      <p><strong>Role:</strong> {userRole}</p>

      <hr />

      {/* CREATE QUIZ SECTION */}
      <h3>Create Quiz</h3>

      <input
        type="text"
        placeholder="Enter quiz title"
        value={quizTitle}
        onChange={(e) => setQuizTitle(e.target.value)}
        style={{ marginRight: "10px", padding: "5px" }}
      />

      <input
        type="number"
        placeholder="Number of Questions"
        value={questionCount}
        onChange={(e) => setQuestionCount(Number(e.target.value))}
        style={{ marginRight: "10px", padding: "5px", width: "180px" }}
      />

      <button onClick={handleCreateQuiz}>
        Create Quiz
      </button>

      <hr />
      
      <h3>📚 Created Quizzes</h3>

{/* {quizzes.length === 0 ? (
  <p>No quizzes created yet.</p>
) : (
  quizzes.map((quiz) => (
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
      <p>Total Questions: {quiz.questions.length}</p>
    </div>
  ))
)} */}
      <h3>📚 Created Quizzes</h3>

{quizzes.map((quiz) => (
  <div key={quiz.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
    <h4>{quiz.title}</h4>

    {quiz.questions.map((q, index) => (
      <div key={index} style={{ marginLeft: "15px" }}>
        <p><b>Q{index + 1}:</b> {q.question}</p>

        {q.options.map((opt, i) => (
          <p key={i}>- {opt}</p>
        ))}

        {attempts
  .filter((a) => a.quizId === quiz.id)
  .map((a) => (
    <div
      key={a.id}
      style={{
        marginLeft: "20px",
        border: "1px dashed gray",
        padding: "5px",
      }}
    >
      <p>
        Student: {a.studentEmail} | Score: {a.score}/{a.total}
      </p>
    </div>
  ))}

        <p style={{ color: "green" }}>
          Correct: {q.correctAnswer}
        </p>
      </div>
    ))}
  </div>
))}

      {/* QUESTION FORM */}
      {showForm && (
        <div>
          <h3>Enter Questions</h3>

          {questions.map((q, index) => (
            <div
              key={index}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                marginBottom: "15px",
                borderRadius: "6px",
              }}
            >
              <h4>Question {index + 1}</h4>

              <input
                type="text"
                placeholder="Enter question"
                value={q.question}
                onChange={(e) =>
                  handleQuestionChange(index, "question", e.target.value)
                }
                style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
              />

              {q.options.map((opt, optIndex) => (
                <input
                  key={optIndex}
                  type="text"
                  placeholder={`Option ${optIndex + 1}`}
                  value={opt}
                  onChange={(e) =>
                    handleOptionChange(index, optIndex, e.target.value)
                  }
                  style={{
                    width: "45%",
                    marginRight: "5px",
                    marginBottom: "5px",
                    padding: "5px",
                  }}
                />
              ))}

              <input
                type="text"
                placeholder="Correct Answer"
                value={q.correctAnswer}
                onChange={(e) =>
                  handleQuestionChange(index, "correctAnswer", e.target.value)
                }
                style={{ marginTop: "10px", padding: "5px", width: "50%" }}
              />
            </div>
          ))}
          
          <button onClick={handleSaveQuiz}>
            Save Quiz
          </button>
        </div>
      )}

      <hr />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}