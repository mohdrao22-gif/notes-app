const express = require("express");
const pool = require("./db");
const verifyToken = require("./auth");
const { Resend } = require("resend");
const resend = new Resend(process.env.RESEND_API_KEY);
const app = express();
app.use(express.json());
const cors = require("cors");
app.use(cors()); // Add this line right below app.use(express.json());

app.get("/health", (req, res) => res.json({ ok: true }));

// Notice verifyToken added here
app.post("/notes", verifyToken, async (req, res) => {
  const { title, body } = req.body;
  // We use req.user.uid from the token instead of "test-user"
  const result = await pool.query(
    "INSERT INTO notes (user_id, title, body) VALUES ($1, $2, $3) RETURNING *",
    [req.user.uid, title, body]
  );
  res.json(result.rows[0]);
});

// Notice verifyToken added here too
app.get("/notes", verifyToken, async (req, res) => {
  const result = await pool.query(
    "SELECT * FROM notes WHERE user_id = $1", 
    [req.user.uid]
  );
  res.json(result.rows);
});
app.post("/welcome", verifyToken, async (req, res) => {
  try {
    const { email } = req.body;
    
    await resend.emails.send({
      from: "onboarding@resend.dev", // Resend's free testing email
      to: email, 
      subject: "Welcome to Notes App",
      html: "<p>Welcome! Your account is ready.</p>"
    });
    
    res.json({ success: true, message: "Email sent!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.listen(3000, () => console.log("listening on 3000"));