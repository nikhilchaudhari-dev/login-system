const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

/* Railway MySQL connection */

const db = mysql.createConnection({
  host: process.env.mysql.railway.internal,
  user: process.env.root,
  password: process.env.aPgCibxhVFMobuXqbYoxTipbIxQTeinE,
  database: process.env.railway,
  port: process.env.MYSQLPORT
});

/* Connect Database */

db.connect((err) => {
  if (err) {
    console.log("Database error:", err);
  } else {
    console.log("MySQL Connected");
  }
});


/* SIGNUP */

app.post("/signup", (req, res) => {

  const { name, email, password } = req.body;

  const checkUser = "SELECT * FROM users WHERE email=?";

  db.query(checkUser,[email],(err,result)=>{

    if(err){
      console.log(err);
      return res.send("Database error");
    }

    if(result.length > 0){
      res.send("Email already registered");
    }
    else{

      const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

      db.query(sql,[name,email,password],(err,result)=>{
        if(err){
          console.log(err);
          return res.send("Signup error");
        }

        res.redirect("/login.html");
      });

    }

  });

});


/* LOGIN */

app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql,[email,password],(err,result)=>{

    if(err){
      console.log(err);
      return res.send("Login error");
    }

    if(result.length > 0){
      res.redirect("/dashboard.html");
    }
    else{
      res.send("Invalid Email or Password");
    }

  });

});


/* Server */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
