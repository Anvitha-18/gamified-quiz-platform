// import { useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
export default function StudentDashboard() {
    const { currentUser, userRole, logout } = useAuth();
//   const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    // navigate("/"); // back to login
  };
  return (<div style={{ padding: "30px" }}>
      <h1>🎓 Student Dashboard</h1>

      <hr />

      <h3>Welcome 👋</h3>
      <p><strong>Email:</strong> {currentUser?.email}</p>
      <p><strong>Role:</strong> {userRole}</p>

      <hr />

      <div style={{ marginTop: "20px" }}>
        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>);
}
