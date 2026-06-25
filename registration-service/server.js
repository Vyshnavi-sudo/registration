const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Registration Service Running");
});

app.post("/register", (req, res) => {

    const { name, email, college } = req.body;

    console.log("New Registration");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("College:", college);

    res.json({
        message: "Registration Successful"
    });

});

app.listen(3000, () => {
    console.log("Server Running On Port 3000");
});