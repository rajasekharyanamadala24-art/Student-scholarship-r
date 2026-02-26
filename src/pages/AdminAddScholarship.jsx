import { useContext, useState } from "react";
import { ScholarshipContext } from "../context/ScholarshipContext";

function AdminAddScholarship() {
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
    <div style={{ padding: 30 }}>
      <h2>Admin Add Scholarship</h2>

      <input placeholder="Scholarship Name" onChange={(e) => setName(e.target.value)} />
      <br /><br />

      <input type="date" onChange={(e) => setDeadline(e.target.value)} />
      <br /><br />

      <input placeholder="Amount" onChange={(e) => setAmount(e.target.value)} />
      <br /><br />

      <button onClick={addScholarship}>Add Scholarship</button>
    </div>
  );
}

export default AdminAddScholarship;