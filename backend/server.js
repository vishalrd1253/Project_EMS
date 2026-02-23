const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());

// Connection
const pool = new Pool({
  connectionString:
    "postgresql://neondb_owner:npg_m5CbMFQpK0Vq@ep-wandering-surf-ai93rls8-pooler.c-4.us-east-1.aws.neon.tech/employeeDB?sslmode=require&channel_binding=require",
  ssl: {
    rejectUnauthorized: false,
  },
});

pool
  .query("SELECT current_database()")
  .then((res) => console.log("Connected DB:", res.rows[0]))
  .catch((err) => console.log(err));

const JWT_SECRET = "employee_project_demo_secret";
const PORT = 5000;

// Create table
const createTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS employees (
      id SERIAL PRIMARY KEY,name VARCHAR(100),
      username VARCHAR(100) UNIQUE NOT NULL,email VARCHAR(100) UNIQUE NOT NULL,
      password TEXT NOT NULL,
    role VARCHAR(20) DEFAULT 'user',
      department VARCHAR(100),
    salary INTEGER
    )
  `);
  console.log("Employees table ready");
};

createTable();

pool
  .query("SELECT username FROM employees")
  .then((res) => console.log("Users in DB:", res.rows))
  .catch((err) => console.log(err));

// Token middleware
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token)
    return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Register
app.post("/register", async (req, res) => {
  const { name, username, email, password, role, department, salary } =
    req.body;

  console.log("Register body:", req.body);

  if (!username) {
    return res.status(400).json({ message: "Username is required" });
  }

  const hashed = await bcrypt.hash(password, 10);

  await pool.query(
    `INSERT INTO employees (name, username, email, password, role, department, salary)
     VALUES ($1,$2,$3,$4,$5,$6,$7)`,
    [name, username, email, hashed, role, department, salary]
  );

  res.json({ message: "Employee created" });
});

// Login
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  console.log("Login body:", req.body);

  try {
    const result = await pool.query(
      "SELECT * FROM employees WHERE username = $1",
      [username.trim()]
    );

    if (result.rows.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = result.rows[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      role: user.role,
      name: user.name,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin employees list
app.get("/employees", verifyToken, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Access denied" });

  const result = await pool.query(
    "SELECT id, name, email, role, department, salary FROM employees"
  );

  res.json(result.rows);
});

// Profile
app.get("/profile", verifyToken, async (req, res) => {
  const result = await pool.query(
    "SELECT id, name, email, role, department, salary FROM employees WHERE id = $1",
    [req.user.id]
  );

  res.json(result.rows[0]);
});

// Delete employee
app.delete("/employees/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Access denied" });

  await pool.query("DELETE FROM employees WHERE id = $1", [req.params.id]);

  res.json({ message: "Employee deleted successfully" });
});

// Server start
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
