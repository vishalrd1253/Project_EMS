import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api";

function Login() {
  const { type } = useParams(); // admin or user
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/login", {
        username,
        password
      });

      if (res.data.role !== type) {
        alert("You are not authorized for this login type");
        return;
      }

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      
      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

    } catch {
      alert("Invalid credentials");
    }
  };

return (
  <div className="container-fluid bg-light vh-100 d-flex justify-content-center align-items-center">
    
    <div className="card shadow-lg p-4" style={{ width: "400px" }}>
      
      <h4 className="text-center mb-4">
        {type === "admin" ? "Admin Login" : "User Login"}
      </h4>

      <form onSubmit={handleSubmit}>

        <div className="mb-3"> <label className="form-label">Username</label>
          <input type="text" className="form-control" placeholder="Enter username" value={username} onChange={(e) => setUsername(e.target.value)} required/>
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
     <input type="password" className="form-control" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>

        <button className="btn btn-primary w-100" type="submit">
          Login
        </button>

      </form>
    </div>
  </div>
);
}

export default Login;
