import React, { useState } from "react";

const TeacherDashboard = ({ questions, attempts, setQuestions }) => {
  const [newQuestion, setNewQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");

  // Add new question (if you have quiz creation)
  const addQuestion = () => {
    if (!newQuestion || !correctAnswer) return;
    setQuestions((prev) => [
      ...prev,
      {
        question: newQuestion,
        options,
        correctAnswer,
      },
    ]);
    setNewQuestion("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>👩‍🏫 Teacher Dashboard</h2>

      {/* ===== Quiz Creation / Add Question Section ===== */}
      <div style={{ marginBottom: "20px", border: "1px solid #ccc", padding: "10px", borderRadius: "5px" }}>
        <h3>Add New Question</h3>
        <input
          type="text"
          placeholder="Question text"
          value={newQuestion}
          onChange={(e) => setNewQuestion(e.target.value)}
          style={{ width: "80%", marginBottom: "10px", padding: "5px" }}
        />
        <div style={{ marginBottom: "10px" }}>
          {options.map((opt, idx) => (
            <input
              key={idx}
              type="text"
              placeholder={`Option ${idx + 1}`}
              value={options[idx]}
              onChange={(e) => {
                const newOpts = [...options];
                newOpts[idx] = e.target.value;
                setOptions(newOpts);
              }}
              style={{ width: "45%", marginRight: "5px", marginBottom: "5px", padding: "5px" }}
            />
          ))}
        </div>
        <input
          type="text"
          placeholder="Correct Answer"
          value={correctAnswer}
          onChange={(e) => setCorrectAnswer(e.target.value)}
          style={{ width: "50%", marginBottom: "10px", padding: "5px" }}
        />
        <br />
        <button
          onClick={addQuestion}
          style={{
            padding: "5px 10px",
            cursor: "pointer",
            backgroundColor: "#222",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          Add Question
        </button>
      </div>
      {/* ===== End Quiz Creation ===== */}

      {/* ===== Questions List ===== */}
      <h3>Questions</h3>
      {questions.length === 0 ? (
        <p>No questions added yet.</p>
      ) : (
        questions.map((q, i) => (
          <div
            key={i}
            style={{
              marginBottom: "20px",
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "5px",
            }}
          >
            <p>
              <b>Q{i + 1}:</b> {q.question}
            </p>
            {q.options && q.options.map((opt, idx) => (
              <p key={idx}>- {opt}</p>
            ))}
            <p>
              <b>Correct Answer:</b> {q.correctAnswer}
            </p>

            {/* ===== Student Attempts for this question ===== */}
            <h5>Student Attempts:</h5>
            {attempts.filter(a => a.detailedResults.some(d => d.question === q.question)).length === 0 ? (
              <p>No attempts yet.</p>
            ) : (
              attempts
                .filter(a => a.detailedResults.some(d => d.question === q.question))
                .map((a, idx) => {
                  const result = a.detailedResults.find(d => d.question === q.question);
                  return (
                    <div
                      key={idx}
                      style={{
                        marginLeft: "10px",
                        marginBottom: "5px",
                        padding: "5px",
                        border: "1px dashed #888",
                        borderRadius: "3px",
                      }}
                    >
                      <p>
                        <b>Student:</b> {a.studentName} | Answered: {result.answered} —{" "}
                        {result.correct ? (
                          <span style={{ color: "green" }}>Correct ✅</span>
                        ) : (
                          <span style={{ color: "red" }}>Wrong ❌</span>
                        )}
                      </p>
                    </div>
                  );
                })
            )}
            {/* ===== End Student Attempts ===== */}
          </div>
        ))
      )}
      {/* ===== End Questions List ===== */}
    </div>
  );
};

export default TeacherDashboard;