import { createContext, useState } from "react";

export const ScholarshipContext = createContext();

export function ScholarshipProvider({ children }) {
  const [scholarships, setScholarships] = useState([
    {
      id: 1,
      name: "National Merit Scholarship",
      deadline: "2026-03-10",
      amount: "₹50,000"
    }
  ]);

  return (
    <ScholarshipContext.Provider value={{ scholarships, setScholarships }}>
      {children}
    </ScholarshipContext.Provider>
  );
}