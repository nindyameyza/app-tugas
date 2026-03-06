const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
host: "db",
user: "root",
password: "root",
database: "testdb"
});

db.connect((err) => {
if (err) {
console.log(err);
} else {
console.log("MySQL Connected");

db.query(`
CREATE TABLE IF NOT EXISTS users(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
email VARCHAR(100)
)
`);
}
});

app.get("/", (req,res)=>{
res.send("API Running");
});

app.get("/users",(req,res)=>{
db.query("SELECT * FROM users",(err,result)=>{
res.json(result);
});
});

app.post("/users",(req.res)=>{
const {name,email} = req.body;
db.query(
"INSERT INTO users(name,email) VALUES (?,?)",
[name,email],
(err.result)=>{
res.json({message:"User added"});
}
);
});

app.delete("/users/:id",(req,res)=>{
db.query(
"DELETE FROM users WHERE id=?",
[req.params.id],
()=>{
res.json({message:"User deleted"});
}
);
});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});
