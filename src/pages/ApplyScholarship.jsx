import { useState } from "react";
import { useParams } from "react-router-dom";

function ApplyScholarship() {
  const { id } = useParams();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    qualification: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application Submitted Successfully!");
    console.log("Scholarship ID:", id, form);
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Apply Scholarship</h2>

      <input name="name" placeholder="Name" onChange={handleChange} /><br /><br />
      <input name="email" placeholder="Email" onChange={handleChange} /><br /><br />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} /><br /><br />
      <input name="qualification" placeholder="Qualification" onChange={handleChange} /><br /><br />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default ApplyScholarship;