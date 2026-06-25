const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "eventdb"
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

app.get("/", (req, res) => {
    res.send("Registration Service Running");
});

app.post("/register", (req, res) => {

    const { name, email, college } = req.body;

    const sql =
        "INSERT INTO registrations(name,email,college) VALUES(?,?,?)";

    db.query(
        sql,
        [name, email, college],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    message: "Database Error"
                });
            }

            res.json({
                message: "Registration Successful"
            });
        }
    );
});

app.listen(3000, () => {
    console.log("Server Running On Port 3000");
});