import { useState } from "react";
import { useNavigate } from "react-router-dom";

function StudentRegister() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = () => {
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentPassword", password);
    alert("Registration Successful!");
    navigate("/student-login");
  };

  return (
    <div className="container">
      <h2>Student Register</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default StudentRegister;