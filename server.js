const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

/* Database connection (local OR Railway cloud) */

const db = mysql.createConnection({
  host: process.env.MYSQLHOST || "localhost",
  user: process.env.MYSQLUSER || "root",
  password: process.env.MYSQLPASSWORD || "8484",
  database: process.env.MYSQLDATABASE || "login_system",
  port: process.env.MYSQLPORT || 3306
});

/* Connect to database */

db.connect((err) => {
  if (err) {
    console.log("Database connection failed:", err);
  } else {
    console.log("MySQL Connected");
  }
});


/* ================= SIGNUP ================= */

app.post("/signup", (req, res) => {

  const { name, email, password } = req.body;

  const checkUser = "SELECT * FROM users WHERE email=?";

  db.query(checkUser, [email], (err, result) => {

    if (err) {
      console.log(err);
      return res.send("Database error");
    }

    if (result.length > 0) {
      res.send("Email already registered");
    } else {

      const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

      db.query(sql, [name, email, password], (err, result) => {

        if (err) {
          console.log(err);
          return res.send("Signup error");
        }

        res.redirect("/login.html");

      });

    }

  });

});


/* ================= LOGIN ================= */

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {

    if (err) {
      console.log(err);
      return res.send("Login error");
    }

    if (result.length > 0) {
      res.redirect("/dashboard.html");
    } else {
      res.send("Invalid Email or Password");
    }

  });

});


/* ================= SERVER ================= */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});

