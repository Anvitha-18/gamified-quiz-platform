import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login ,userRole,currentUser} = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      return setError("All fields are required");
    }

    try {
      await login(email, password);
      // navigate("/");
    } catch (err) {
        console.error(err);
      setError("Invalid credentials");
    }
  };
   useEffect(() => {
    if (currentUser && userRole) {
    if (userRole === "student") {
      navigate("/student");
    } else if (userRole === "teacher") {
      navigate("/teacher");
    }
  }
  }, [currentUser,userRole, navigate]);
  return (
    <div className="login-container">
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
      <p>Don't have an account?</p>

      <button onClick={() => navigate("/register")}>
       Register
      </button>
    </div>
  );
};

export default Login;