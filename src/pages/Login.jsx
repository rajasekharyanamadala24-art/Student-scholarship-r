import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const location = useLocation();
  const role = location.state?.role || "student";
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Invalid Credentials! Please Sign Up");
      return;
    }

    if (role === "admin") navigate("/admin");
    else navigate("/home");
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>{role.toUpperCase()} Login</h2>

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br /><br />

      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;