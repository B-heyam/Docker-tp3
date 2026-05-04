const express = require("express")
const router = express.Router()
const { getDb } = require("../db")

// CREATE TABLE
function createTable() {
  getDb().query(`CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    email VARCHAR(255)
  )`, (err) => {
    if (err) console.error("Table creation failed:", err);
    else console.log("✅ Table ready");
  });
}

// CREATE
router.post("/", (req, res) => {
  const { name, email } = req.body;
  getDb().query("INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: result.insertId, name, email });
    }
  );
});

// READ ALL
router.get("/", (req, res) => {
  getDb().query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// UPDATE
router.put("/:id", (req, res) => {
  const { name, email } = req.body;
  getDb().query("UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Updated successfully" });
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  getDb().query("DELETE FROM users WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Deleted successfully" });
    }
  );
});

module.exports = { router, createTable };  // 👈 export both