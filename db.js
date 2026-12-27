const Database = require("better-sqlite3");
const path = require("path");

const dbFile = process.env.DATABASE_FILE || path.join(__dirname, "internships.db");
const db = new Database(dbFile);
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS internships (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    location TEXT NOT NULL,
    description TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    internship_id INTEGER NOT NULL,
    resume_url TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (internship_id) REFERENCES internships(id)
  );
`);

const count = db.prepare("SELECT COUNT(*) AS count FROM internships").get().count;
if (count === 0) {
  const insert = db.prepare("INSERT INTO internships (title, company, location, description) VALUES (?, ?, ?, ?)");
  const seed = db.transaction(() => {
    insert.run("Frontend Developer Intern", "BrightTech", "Remote", "Build responsive interfaces with HTML, CSS, and JavaScript.");
    insert.run("Backend Developer Intern", "CodeWorks", "Chennai", "Work with REST APIs, Node.js, and databases.");
    insert.run("QA Engineer Intern", "QualityLabs", "Hybrid", "Help test web applications and report defects.");
  });
  seed();
}

module.exports = db;
