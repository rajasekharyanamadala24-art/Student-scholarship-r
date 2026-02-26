import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {
  const location = useLocation();
  const role = location.state?.role || "student";
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    alert(role + " Registered Successfully!");
    navigate("/login", { state: { role } });
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>{role.toUpperCase()} Sign Up</h2>

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleRegister}>Register</button>
    </div>
  );
}

export default Register;