const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "8484",
  database: "login_system"
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("MySQL Connected");
  }
});


/* SIGNUP */

app.post("/signup", (req, res) => {

  const { name, email, password } = req.body;

  const checkUser = "SELECT * FROM users WHERE email=?";

  db.query(checkUser,[email],(err,result)=>{

    if(result.length > 0){
      res.send("Email already registered");
    }
    else{

      const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

      db.query(sql,[name,email,password],(err,result)=>{
        if(err) throw err;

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

    if(result.length > 0){
      res.redirect("/dashboard.html");
    }
    else{
      res.send("Invalid Email or Password");
    }

  });

});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});