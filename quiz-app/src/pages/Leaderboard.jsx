function Leaderboard() {
  const students = [
    { name: "Alice", points: 500 },
    { name: "Bob", points: 300 },
    { name: "Charlie", points: 100 },
  ];

  return (
    <div>
      <h1>Leaderboard</h1>

      <ol>
        <li>🥇 Alice - 500</li>
        <li>🥈 Bob - 300</li>
        <li>🥉 Charlie - 100</li>
      </ol>
    </div>
  );
}

export default Leaderboard;