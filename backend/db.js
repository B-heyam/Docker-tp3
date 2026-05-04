const mysql = require("mysql2")

let dbConnection = null;

function connectWithRetry(callback) {
  const db = mysql.createConnection({
    host: process.env.DB_HOST || "mysql",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "root",
    database: process.env.DB_NAME || "testdb",
  });

  db.connect((err) => {
    if (err) {
      console.error("❌ MySQL not ready:", err.code);
      db.destroy();
      setTimeout(() => connectWithRetry(callback), 5000);
    } else {
      console.log("✅ Connected to MySQL");
      dbConnection = db;
      callback(db);
    }
  });
}

function getDb() {
  return dbConnection;
}

module.exports = { connectWithRetry, getDb };