import { useEffect, useState } from "react";
import API from "../api";
import Navbar from "../components/Navbar";
import employeeImg from "../assets/employee.jpg";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await API.get("/employees", {
          headers: {
            Authorization: token,
          },
        });

        setEmployees(res.data);
      } catch (err) {
        console.error("Error fetching employees", err);
      }
    };

    fetchEmployees();
  }, []);

  const deleteEmployee = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/employees/${id}`, {
        headers: {
          Authorization: token,
        },
      });

      setEmployees(employees.filter((emp) => emp.id !== id));

      if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
      }
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid mt-4">
        <div className="row">
      <div className="col-md-8">
            <h4 className="mb-4">Employees</h4>

            <div className="row">
              {employees.map((emp) => (
                <div className="col-md-6 mb-4" key={emp.id}>
                  <div className="card shadow-sm h-100" style={{ cursor: "pointer" }} onClick={() => setSelectedEmployee(emp)}>
            <img src={employeeImg} className="card-img-top" alt="employee" style={{ height: "200px", objectFit: "cover" }} />

                    <div className="card-body">
                      <h5 className="card-title">{emp.name}</h5>

               <span className={`badge ${emp.role === "admin"? "bg-danger": "bg-primary"} mb-2`} >{emp.role}</span>

                      <p className="card-text text-muted">
                        Department: {emp.department}
                      </p>

                      <button className="btn btn-danger btn-sm" onClick={(e) => {e.stopPropagation(); deleteEmployee(emp.id); }}>Delete</button>
                    </div>  
                       </div>  
                           </div> ))} 
                            </div> 
                            </div>

          <div className="col-md-4">
            {selectedEmployee && (
              <div className="card shadow p-4">
         <div className="text-center"><img src={employeeImg} alt="employee" className="rounded-circle mb-3" style={{ width: "120px", height: "120px", objectFit: "cover",}} />

                  <h4>{selectedEmployee.name}</h4>
      <span className={`badge ${selectedEmployee.role === "admin" ? "bg-danger" : "bg-primary"}`}>{selectedEmployee.role}</span>
                </div><hr />
                <p> <strong>Username:</strong> {selectedEmployee.username}
                </p>
                <p> <strong>Email:</strong> {selectedEmployee.email}
                </p>
                <p>  <strong>Department:</strong>{" "}
                  {selectedEmployee.department}
                </p>
                <p><strong>Salary:</strong> ₹{selectedEmployee.salary}  </p>

      <button className="btn btn-secondary btn-sm mt-2" onClick={() => setSelectedEmployee(null)}>Close</button>
              </div>
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
