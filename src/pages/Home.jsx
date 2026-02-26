import { useContext } from "react";
import { ScholarshipContext } from "../context/ScholarshipContext";
import { useNavigate } from "react-router-dom";

function Home() {
  const { scholarships } = useContext(ScholarshipContext);
  const navigate = useNavigate();

  return (
    <div style={{ padding: 20 }}>
      <h2>Available Scholarships</h2>

      {scholarships.map((s) => (
        <div key={s.id} style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
          <h3>{s.name}</h3>
          <p>Deadline: {s.deadline}</p>
          <p>Amount: {s.amount}</p>

          <button onClick={() => navigate(`/apply/${s.id}`)}>Apply Now</button>
        </div>
      ))}
    </div>
  );
}

export default Home;