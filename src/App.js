import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route path="/" element={<Login />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* ✅ ADMIN (VERY IMPORTANT *) */}
        <Route path="/admin/*" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;