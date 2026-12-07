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
    console.log("Xato: reja bo‘sh yuborildi");
    return res.status(400).send("Reja bo‘sh bo‘lishi mumkin emas");
  }

  try {
    const result = await db.collection("plans").insertOne({ reja: newReja, createdAt: new Date() });
    console.log("Yangi reja qo‘shildi:", newReja);
    console.log("MongoDBga qo‘shildi. Inserted ID:", result.insertedId);
    res.redirect("/");
  } catch (err) {
    console.log("Reja qo‘shishda xato:", err);
    res.status(500).send("Something went wrong");
  }
});

app.delete("/plans", async (req, res) => {
  try {
    const result = await db.collection("plans").deleteMany({});
    console.log("Hamma rejalar o‘chirildi:", result.deletedCount);
    res.json({ success: true });
  } catch (err) {
    console.log("Hamma rejalarni o‘chirishda xato:", err);
    res.status(500).json({ success: false });
  }
});

app.delete("/plans/:id", async (req, res) => {
  try {
    const result = await db.collection("plans").deleteOne({ _id: new ObjectId(req.params.id) });
    console.log("Reja o‘chirildi:", req.params.id);
    res.json({ success: true, deletedCount: result.deletedCount });
  } catch (err) {
    console.log("Rejani o‘chirishda xato:", err);
    res.status(500).json({ success: false });
  }
});

app.get("/", async (req, res) => {
  try {
    const plans = await db.collection("plans").find().sort({ createdAt: -1 }).toArray();
    console.log("Sahifa ochildi. Rejalar soni:", plans.length);
    res.render("reja", { user, plans });
  } catch (err) {
    console.log("Rejalarni olishda xato:", err);
    res.status(500).send("Something went wrong");
  }
});

module.exports = app;