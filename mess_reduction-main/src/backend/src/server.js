import express from 'express';
import cors from "cors";
import client from "./index.js";

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// ── Student Signup ──────────────────────────────────────────────────────────
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const result = await client.query(
      `INSERT INTO users(name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email`,
      [name, email, password]
    );
    return res.status(201).json({ message: "User created successfully.", user: result.rows[0] });
  } catch (err) {
    console.error("Signup error:", err.message);
    if (err.code === "23505") {
      // unique violation – email already exists
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    return res.status(500).json({ error: "Internal server error." });
  }
});

// ── Student Login ───────────────────────────────────────────────────────────
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const result = await client.query(
      `SELECT id, name, email FROM users WHERE email = $1 AND password = $2`,
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    return res.status(200).json({ message: "Login successful.", user: result.rows[0] });
  } catch (err) {
    console.error("Login error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// ── Caretaker Signup ────────────────────────────────────────────────────────
app.post("/caretaker/signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const result = await client.query(
      `INSERT INTO caretakers(name, email, password) VALUES ($1, $2, $3) RETURNING id, name, email`,
      [name, email, password]
    );
    return res.status(201).json({ message: "Caretaker account created.", user: result.rows[0] });
  } catch (err) {
    console.error("Caretaker signup error:", err.message);
    if (err.code === "23505") {
      return res.status(409).json({ error: "An account with this email already exists." });
    }
    return res.status(500).json({ error: "Internal server error." });
  }
});

// ── Caretaker Login ─────────────────────────────────────────────────────────
app.post("/caretaker/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const result = await client.query(
      `SELECT id, name, email FROM caretakers WHERE email = $1 AND password = $2`,
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    return res.status(200).json({ message: "Login successful.", user: result.rows[0] });
  } catch (err) {
    console.error("Caretaker login error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// ── Student Reduction Form ────────────────────────────────────────────────────
app.post("/reduction", async (req, res) => {
  const { student_name, roll_no, hostel_name, course_year, from_date, to_date, reduction_type } = req.body;

  if (!student_name || !roll_no || !hostel_name || !course_year || !from_date || !to_date || !reduction_type) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    const result = await client.query(
      `INSERT INTO reductions(student_name, roll_no, hostel_name, course_year, from_date, to_date, reduction_type) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
      [student_name, roll_no, hostel_name, course_year, from_date, to_date, reduction_type]
    );
    return res.status(201).json({ message: "Reduction form submitted successfully.", data: result.rows[0] });
  } catch (err) {
    console.error("Reduction form error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
