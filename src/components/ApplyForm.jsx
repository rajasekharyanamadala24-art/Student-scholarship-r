import { useState } from "react";

function ApplyForm({ onClose }) {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    qualification: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    alert("Application Submitted Successfully!");
    console.log("Student Data:", form);
    onClose(); // Close form
  };

  return (
    <div className="container">
      <h2>Scholarship Application Form</h2>

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      <input type="date" name="dob" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} />
      <input name="qualification" placeholder="Qualification" onChange={handleChange} />

      <button onClick={handleSubmit}>Submit</button>
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}

export default ApplyForm;