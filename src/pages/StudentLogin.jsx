import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const savedEmail = localStorage.getItem("studentEmail");
    const savedPassword = localStorage.getItem("studentPassword");

    if (email === savedEmail && password === savedPassword) {
      navigate("/home");
    } else {
      setError("❌ Invalid credentials. Please sign up first.");
    }
  };

  return (
    <div className="container">
      <h2>Student Login</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default StudentLogin;