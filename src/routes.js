const { Router } = require("express");
const pool = require("./db");
const crypto = require("crypto");

const router = Router();

// Generate short code
function generateCode(length = 6) {
  return crypto.randomBytes(length).toString("hex").slice(0, length);
}

// POST /api/urls
router.post("/urls", async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  const code = generateCode(6);

  try {
    const [result] = await pool.query(
      "INSERT INTO urls (short_code, original_url) VALUES (?, ?)",
      [code, url]
    );
    res.json({ id: result.insertId, short_code: code, original_url: url });
  } catch (err) {
    console.error("❌ DB Insert Error:", err.sqlMessage || err);
    res.status(500).json({ error: "Database error" });
  }
});

// GET /api/urls/:code
router.get("/urls/:code", async (req, res) => {
  const { code } = req.params;
  try {
    const [rows] = await pool.query(
      "SELECT original_url FROM urls WHERE short_code = ?",
      [code]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json({ url: rows[0].original_url });
    // OR: res.redirect(rows[0].original_url);
  } catch (err) {
    console.error("❌ DB Fetch Error:", err.sqlMessage || err);
    res.status(500).json({ error: "Database error" });
  }
});

module.exports = router;
