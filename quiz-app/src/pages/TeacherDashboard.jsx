import { useAuth } from "../context/AuthContext";

export default function TeacherDashboard() {
   
  const { currentUser, userRole, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };
  return(
  <div style={{ padding: "30px" }}>
      <h1>👩‍🏫 Teacher Dashboard</h1>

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
    </div>
  );
}
