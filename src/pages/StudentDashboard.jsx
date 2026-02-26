import ScholarshipCard from "../components/ScholarshipCard";

function StudentDashboard() {
  const scholarships = [
    { name: "National Merit Scholarship", deadline: "2026-03-10", status: "Open" },
    { name: "AICTE Scholarship", deadline: "2026-04-05", status: "Applied" },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Dashboard</h2>
      {scholarships.map((s, index) => (
        <ScholarshipCard key={index} {...s} />
      ))}
    </div>
  );
}

export default StudentDashboard;