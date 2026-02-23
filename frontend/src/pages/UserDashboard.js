import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import employeeImg from "../assets/employee.jpg";

function UserDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/profile", {
          headers: {
            Authorization: token,
          },
        });

        setUser(res.data);
      } catch (err) {
        console.error("Error fetching profile", err);
      }
    };

    fetchProfile();
  }, []);

  if (!user) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-4">
        <div className="row">

          <div className="col-md-3">
            <div className="card shadow p-4 text-center">
        <img src={employeeImg} alt="profile" className="rounded-circle mb-3"
        style={{width: "120px", height: "120px", objectFit: "cover" }}  />

        <h5>{user.name}</h5>

       <span className="badge bg-primary">{user.role}</span><hr /> 
       <p className="text-muted small">Welcome to your dashboard</p>
            </div>
          </div>

          <div className="col-md-9">
            <div className="card shadow p-4">
              <h4 className="mb-4">Profile Details</h4>

       <p><strong>Username:</strong> {user.username}</p>
       <p><strong>Email:</strong> {user.email}</p>
       <p><strong>Department:</strong> {user.department}</p>
       <p><strong>Salary:</strong> ₹{user.salary}</p>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default UserDashboard;
