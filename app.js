console.log("Web Serverni boshlash");

const express = require("express");
const fs = require("fs");
const { ObjectId } = require("mongodb");
const app = express();

let user;

fs.readFile("database/user.json", "utf8", (error, data) => {
  if (error) {
    console.log("ERROR:", error);
    return;
  }

  user = JSON.parse(data);
});

const db = require("./server").db();

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views", "views");
app.set("view engine", "ejs");

app.post("/creat-itam", async (req, res) => {
  const newReja = String(req.body.reja || "").trim();

  if (!newReja) {
    return res.status(400).send("Reja bo‘sh bo‘lishi mumkin emas");
  }

  try {
    await db.collection("plans").insertOne({ reja: newReja, createdAt: new Date() });
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong");
  }
});

app.delete("/plans", async (req, res) => {
  try {
    await db.collection("plans").deleteMany({});
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});

app.delete("/plans/:id", async (req, res) => {
  try {
    await db.collection("plans").deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false });
  }
});

app.get("/", async (req, res) => {
  try {
    const plans = await db.collection("plans").find().sort({ createdAt: -1 }).toArray();
    res.render("reja", { user, plans });
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong");
  }
});

module.exports = app;