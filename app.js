const express = require("express");
const app = express();
app.get("/", (req, res) => {
    res.send("Home Page");
});

app.get("/about", (req, res) => {
    res.send("About Page");
});

app.get("/contact", (req, res) => {
    res.send("Contact Page");
});
app.get("/display", (req, res) => {
    res.send("Display Page");
});

app.get("/turbo", (req, res) => {
    res.send("Turbo Page");
});

app.get("/union", (req, res) => {
    res.send("Union Page");
});
app.get("/good", (req, res) => {
    res.send("Good Page");
});
app.get("/rolex", (req, res) => {
    res.send("Rolex Page");
});

app.listen(3000, () => {
    console.log("Server Started");
});
