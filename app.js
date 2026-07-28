require("dotenv").config();
const mongoose = require("mongoose");
const express = require("express");
const app = express();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log("Mit MongoDB verbunden"))
    .catch((err) => console.error("DB-Fehler:", err));

const mahlzeitSchema = new mongoose.Schema({
    name: String,
    kcal: Number,
});
const Mahlzeit = mongoose.model("Mahlzeit", mahlzeitSchema)

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true,}));

app.get("/", async (req, res) => {
    const mahlzeiten =await Mahlzeit.find();
    let gesamt = 0;
    mahlzeiten.forEach(function (m) {
        gesamt += m.kcal;
    });
    res.render("index", { mahlzeiten, gesamt });
});

app.post("/hinzufuegen", async (req, res) => {
  await Mahlzeit.create({
    name: req.body.name,
    kcal: Number(req.body.kcal),
  });
  res.redirect("/");
});

app.post("/loeschen/:id", async (req, res) => {
    await Mahlzeit.findByIdAndDelete(req.params.id);
    res.redirect("/");
});

const PORT = process.env.Port || 3000; 
app.listen(PORT, () => {
    console.log("Server läuft auf auf Port" + PORT);
});