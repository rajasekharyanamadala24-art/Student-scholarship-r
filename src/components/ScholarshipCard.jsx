function ScholarshipCard({ name, deadline, status }) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" }}>
      <h3>{name}</h3>
      <p>Deadline: {deadline}</p>
      <p>Status: {status}</p>
    </div>
  );
}

export default ScholarshipCard;