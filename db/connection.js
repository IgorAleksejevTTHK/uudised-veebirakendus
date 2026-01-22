const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "igor"
});

db.connect(err => {
    if (err) {
        console.error("❌ MySQL error:", err.message);
    } else {
        console.log("✅ MySQL connected");
    }
});

module.exports = db;
