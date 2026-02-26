import { useState } from "react";
import { useNavigate } from "react-router-dom";

function RoleSelect() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <h2>Scholarship Management System</h2>

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="">Select Role</option>
        <option value="student">Student</option>
        <option value="admin">Admin</option>
      </select>

      <br /><br />

      <button disabled={!role} onClick={() => navigate("/login", { state: { role } })}>
        Login
      </button>

      <br /><br />

      <button disabled={!role} onClick={() => navigate("/register", { state: { role } })}>
        Sign Up
      </button>
    </div>
  );
}

export default RoleSelect;