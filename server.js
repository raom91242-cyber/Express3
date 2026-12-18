const express = require('express');

const app = express();

app.get("/orders", (req, res, next) => {
    res.send("<h1>Here is the list of all orders.</h1>");
    next();
})

app.get("/users", (req, res, next) => {
    res.send("<h1>Here is the list of all users.</h1>");
    next();
})

app.post("/orders", (req, res, next) => {
    res.send("<h1>A new order has been created.</h1>");
    next();
})

app.post("/users", (req, res, next) => {
    res.send("<h1>A new user has been added.</h1>");
    next();
})

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})

