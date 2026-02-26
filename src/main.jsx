import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ScholarshipProvider } from "./context/ScholarshipContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ScholarshipProvider>
    <App />
  </ScholarshipProvider>
);