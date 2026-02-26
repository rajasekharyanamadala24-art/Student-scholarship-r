import { BrowserRouter, Routes, Route } from "react-router-dom";

import RoleSelect from "./pages/RoleSelect";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import AdminAddScholarship from "./pages/AdminAddScholarship";
import ApplyScholarship from "./pages/ApplyScholarship";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelect />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<Home />} />
        <Route path="/admin" element={<AdminAddScholarship />} />
        <Route path="/apply/:id" element={<ApplyScholarship />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;