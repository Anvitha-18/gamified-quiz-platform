export default function ResultPage({ score, total }) {
  const percentage = (score / total) * 100;

  let message = "Keep Practicing";

  if (percentage >= 80) message = "Excellent!";
  else if (percentage >= 50) message = "Good Job!";

  return (
    <div>
      <h2>Quiz Finished 🎉</h2>
      <p>Your Score: {score} / {total}</p>
      <p>{message}</p>
    </div>
  );
}