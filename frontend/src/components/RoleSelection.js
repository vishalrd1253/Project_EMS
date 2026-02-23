import { useNavigate } from "react-router-dom";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="container-fluid bg-light vh-100 d-flex justify-content-center align-items-center">
      
      <div className="card shadow-lg p-5 text-center" style={{ width: "380px" }}>
        
        <h4 className="mb-4">Select Login Type</h4>

        <button className="btn btn-primary w-100 mb-3" onClick={() => navigate("/login/admin")} >Admin Login</button>

        <button className="btn btn-outline-primary w-100" onClick={() => navigate("/login/user")} >User Login</button>

      </div>
    </div>
  );
}

export default RoleSelection;
