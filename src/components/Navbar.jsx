import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{ background: "#2563eb", padding: "10px", color: "white", display: "flex", justifyContent: "space-between" }}>
      <h3>🎓 Scholarship Portal</h3>
      <button onClick={logout} style={{ background: "red", color: "white", border: "none", padding: "5px 10px" }}>
        Logout
      </button>
    </div>
  );
}

export default Navbar;