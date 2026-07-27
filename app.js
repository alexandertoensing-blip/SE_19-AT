const express = require("express");
const app = express();

app.set("view engine", "ejs");


app.get("/", (req, res) => {
    const mahlzeiten = [
        { name: "Hafferflocken mit Banane", kcal:350},
        { name: "Hänchen mit Reis", kcal: 600}
    ];
    res.render("index", {mahlzeiten: mahlzeiten });
});

app.listen(3000,() => {
    console.log("Server läuft auf http://localhost:3000");

});