require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const app = express();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("Mit MongoDB verbunden"))
    .catch((err) => console.error("DB-Fehler:", err));

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true,}));

let mahlzeiten = [
        { name: "Hafferflocken mit Banane", kcal:350},
        { name: "Hänchen mit Reis", kcal: 600},
    ];


app.get("/", (req, res) => {
    let gesamt = 0;
    mahlzeiten.forEach(function (m) {
        gesamt += m.kcal;
    });
    res.render("index", { mahlzeiten, gesamt });
});

app.post("/hinzufuegen", (req, res) => {
    const neueMahlzeit = {
        name: req.body.name,
        kcal: Number(req.body.kcal),
    };
    mahlzeiten.push(neueMahlzeit);
    res.redirect("/");
});

app.listen(3000,() => {
    console.log("Server läuft auf http://localhost:3000");

});