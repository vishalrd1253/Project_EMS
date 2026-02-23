import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelection from "./components/RoleSelection";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
    <Route path="/" element={<RoleSelection />} />
    <Route path="/login/:type" element={<Login />} />
    <Route path="/admin" element={<AdminDashboard />} />
    <Route path="/user" element={<UserDashboard />} />
      </Routes>
    </BrowserRouter> 
  );
}

export default App;
