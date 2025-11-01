const express = require("express");
const mysql = require("mysql2");
const path = require("path");

const app = express();
const PORT = 3000;

// ✅ Connect to MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "nodeuser",
  password: "mypass123",
  database: "chat_app"
});


db.connect((err) => {
  if (err) throw err;
  console.log("✅ MySQL connected");
});

// ✅ Middleware
app.use(express.json());
app.use(express.static(__dirname)); // serve index.html
app.use(express.urlencoded({ extended: true }));

// ✅ Serve homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ✅ Get all messages
app.get("/messages", (req, res) => {
  db.query("SELECT * FROM messages ORDER BY created_at DESC", (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

// ✅ Post a new message
app.post("/messages", (req, res) => {
  const { username, message } = req.body;
  if (!username || !message) {
    return res.status(400).json({ error: "Missing username or message" });
  }

  db.query(
    "INSERT INTO messages (username, message) VALUES (?, ?)",
    [username, message],
    (err) => {
      if (err) throw err;
      res.json({ success: true });
    }
  );
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
