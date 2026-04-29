import express from 'express';
import cors from "cors";
import client from "./index.js";
import nodemailer from "nodemailer";
import crypto from "crypto";



const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Log all requests
app.use((req, res, next) => {
  console.log(`[REQUEST] ${req.method} ${req.url}`);
  next();
});


// Global error handlers to prevent silent exits
process.on('uncaughtException', (err) => {
  console.error('CRITICAL: Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('CRITICAL: Unhandled Rejection at:', promise, 'reason:', reason);
});


// ── Auto-initialize tables ───────────────────────────────────────────────────
async function initDb() {
  try {
    // 1. Create tables if they don't exist
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(150) UNIQUE, password VARCHAR(255));
      CREATE TABLE IF NOT EXISTS otps (id SERIAL PRIMARY KEY, email VARCHAR(150) UNIQUE, otp_code VARCHAR(6), expires_at TIMESTAMP);
      CREATE TABLE IF NOT EXISTS caretakers (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(150) UNIQUE, password VARCHAR(255));
      CREATE TABLE IF NOT EXISTS reductions (
        id SERIAL PRIMARY KEY, student_name VARCHAR(100), roll_no VARCHAR(50), hostel_name VARCHAR(100), 
        course_year VARCHAR(50), from_date DATE, to_date DATE, reduction_type VARCHAR(50)
      );
    `);

    // 2. Run migrations (Add missing columns to old tables)
    const migrations = [
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS roll_no VARCHAR(50)",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS hostel_name VARCHAR(100)",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS course_name VARCHAR(100)",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS year_of_study INTEGER",
      "ALTER TABLE users ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT NOW()"
    ];

    for (const sql of migrations) {
      await client.query(sql);
    }

    console.log("✅ Database initialized and migrations applied successfully.");
  } catch (err) {
    console.error("❌ Database initialization error:", err.message);
  }
}

// ── Nodemailer Transporter Setup ───────────────────────────────────────────
let transporter;
async function setupMail() {
  // IMPORTANT: Replace these with your actual Gmail and App Password
  const GMAIL_USER = 'sundharamoorthy6372@gmail.com';
  const GMAIL_PASS = 'fbiq avad iqmm ltnk'; // 16-character code

  if (GMAIL_USER === 'YOUR_EMAIL@gmail.com') {
    console.warn("[MAIL] Using Ethereal Mock because Gmail credentials are not set.");
    let testAccount = await nodemailer.createTestAccount();
    transporter = nodemailer.createTransport({
      host: "smtp.ethereal.email", port: 587, secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass }
    });
  } else {
    transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // Use STARTTLS
      auth: { user: GMAIL_USER, pass: GMAIL_PASS },
      tls: {
        rejectUnauthorized: false // Helps with some local network restrictions
      },
      connectionTimeout: 10000, // 10 seconds
      greetingTimeout: 5000,
      socketTimeout: 10000,
    });
    console.log(`[MAIL] Gmail (Port 587) configured for ${GMAIL_USER}`);
  }
}
setupMail();

// ── Root Route ──────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.send("Backend server is running correctly! Visit http://localhost:5173 for the app.");
});

// ── OTP Service ─────────────────────────────────────────────────────────────
app.post("/api/send-otp", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required." });

  const otpCode = crypto.randomInt(100000, 999999).toString();
  const expiresAt = new Date(Date.now() + 5 * 60000);

  try {
    await client.query(
      `INSERT INTO otps (email, otp_code, expires_at) VALUES ($1, $2, $3) 
       ON CONFLICT (email) DO UPDATE SET otp_code = EXCLUDED.otp_code, expires_at = EXCLUDED.expires_at`,
      [email, otpCode, expiresAt]
    );

    const mailOptions = {
      from: '"CUTN Mess Reduction" <no-reply@cutn.ac.in>',
      to: email,
      subject: "Your OTP for Student Signup",
      html: `
        <div style="font-family: sans-serif; padding: 20px; border: 1px solid #ddd; border-top: 4px solid #2563eb;">
          <h2 style="color: #2563eb;">Verify Your Email</h2>
          <p>Your OTP for sign up is:</p>
          <div style="font-size: 32px; font-weight: bold; padding: 10px 0;">${otpCode}</div>
          <p style="color: #718096; font-size: 14px;">Valid for 5 minutes.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`[MAIL] OTP Sent to ${email}`);

    return res.status(200).json({ message: "OTP sent successfully to your email." });
  } catch (err) {
    console.error("OTP Error:", err.message);
    return res.status(500).json({ error: "Failed to send OTP.", detail: err.message });
  }
});

// ── Student Signup ──────────────────────────────────────────────────────────
app.post("/api/signup", async (req, res) => {
  const { name, email, password, roll_no, hostel_name, course_name, year_of_study, otp } = req.body;

  if (!name || !email || !password || !roll_no || !hostel_name || !course_name || !year_of_study || !otp) {
    return res.status(400).json({ error: "All fields and OTP are required." });
  }

  try {
    // Verify OTP
    const otpResult = await client.query(
      `SELECT otp_code, expires_at FROM otps WHERE email = $1`,
      [email]
    );

    if (otpResult.rows.length === 0) {
      return res.status(400).json({ error: "No OTP sent for this email." });
    }

    const { otp_code, expires_at } = otpResult.rows[0];

    if (otp_code !== otp) {
      return res.status(400).json({ error: "Invalid OTP." });
    }

    if (new Date() > new Date(expires_at)) {
      return res.status(400).json({ error: "OTP has expired. Please request a new one." });
    }

    const result = await client.query(
      `INSERT INTO users(name, email, password, roll_no, hostel_name, course_name, year_of_study) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, name, email, roll_no, hostel_name, course_name, year_of_study`,
      [name, email, password, roll_no, hostel_name, course_name, year_of_study]
    );

    // Delete the verified OTP
    await client.query(`DELETE FROM otps WHERE email = $1`, [email]);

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
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required." });
  }

  try {
    const result = await client.query(
      `SELECT id, name, email, roll_no, hostel_name, course_name, year_of_study FROM users WHERE email = $1 AND password = $2`,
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

/*
// ── Caretaker Signup ────────────────────────────────────────────────────────
app.post("/api/caretaker/signup", async (req, res) => {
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
*/

// ── Caretaker Login ─────────────────────────────────────────────────────────
app.post("/api/caretaker/login", async (req, res) => {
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
app.post("/api/reduction", async (req, res) => {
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

// ── Get Student Profile ───────────────────────────────────────────────────────
app.get("/api/student/profile/:email", async (req, res) => {
  const { email } = req.params;
  try {
    const result = await client.query(
      `SELECT id, name, email, roll_no, hostel_name, course_name, year_of_study, created_at FROM users WHERE email = $1`,
      [email]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Student not found." });
    }
    return res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error("Profile fetch error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
});

// ── Get Student Reduction History ──────────────────────────────────────────────
app.get("/api/reductions/:roll_no", async (req, res) => {
  const { roll_no } = req.params;
  try {
    const result = await client.query(
      `SELECT * FROM reductions WHERE roll_no = $1 ORDER BY from_date DESC`,
      [roll_no]
    );
    return res.status(200).json(result.rows);
  } catch (err) {
    console.error("Reduction history error:", err.message);
    return res.status(500).json({ error: "Internal server error." });
  }
});

app.listen(port, async () => {
  console.log(`Backend server running on http://localhost:${port}`);
  try {
    await initDb();
  } catch (err) {
    console.error("Failed to initialize DB tables:", err.message);
  }
});

