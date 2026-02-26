import { useContext, useState } from "react";
import { ScholarshipContext } from "../ScholarshipContext";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const { scholarships, setScholarships } = useContext(ScholarshipContext);
  const [name, setName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [amount, setAmount] = useState("");

  const addScholarship = () => {
    const newScholarship = {
      id: scholarships.length + 1,
      name,
      deadline,
      amount
    };
    setScholarships([...scholarships, newScholarship]);
    alert("Scholarship Added!");
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: 20 }}>
        <h2>Admin Dashboard</h2>

        <h3>Add Scholarship</h3>
        <input placeholder="Scholarship Name" onChange={(e) => setName(e.target.value)} /><br /><br />
        <input type="date" onChange={(e) => setDeadline(e.target.value)} /><br /><br />
        <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} /><br /><br />
        <button onClick={addScholarship}>Add</button>
      </div>
    </>
  );
}

export default AdminDashboard;