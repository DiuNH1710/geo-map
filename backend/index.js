// backend/index.js
const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());

const pool = new Pool({
  host: "localhost",
  port: 5432,
  database: "postgres",
  user: "postgres",
  password: "123456",
});

app.get("/bubbles", async (req, res) => {
  try {
    const query = `
      SELECT
        tencongtysanxuat,
        latitude,
        longitude,
        COUNT(*) AS value
      FROM merged_production_locations
      WHERE latitude IS NOT NULL
        AND longitude IS NOT NULL
      GROUP BY tencongtysanxuat, latitude, longitude
      ORDER BY value DESC
      LIMIT 1000
    `;

    const { rows } = await pool.query(query);

    // Trả về mảng object có đủ trường cần thiết
    const data = rows.map((row) => ({
      tencongtysanxuat: row.tencongtysanxuat,
      latitude: Number(row.latitude),
      longitude: Number(row.longitude),
      value: Number(row.value),
    }));

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database error" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
