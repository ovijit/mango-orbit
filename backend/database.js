const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./mango_orbit.db", (err) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("Connected to MangoOrbit database");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic TEXT NOT NULL,
    minutes INTEGER NOT NULL,
    note TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )
`);

// Add completed column to older database if it does not exist
db.run(`ALTER TABLE sessions ADD COLUMN completed INTEGER DEFAULT 0`, (err) => {
  if (err) {
    // This is okay if the column already exists
  }
});

module.exports = db;