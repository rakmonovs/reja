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
// mongo db call 
const db = require("./server").db();
const mongodb = require("mongodb");

// 1 KRISH CODE
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// 2 session code
// 3 views code 
app.set("views", "views");
app.set("view engine", "ejs");

// app.get("/", (req, res) => {
//   res.render("reja");
// });
// 4 ROUTING code
app.post("/create-itam", (req, res) => {
  console.log("user entered /create-item");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) =>{
    console.log(data.ops);
    res.json(data.ops[0]);
  }); 
});

app.post("/edit-item", (req, res) => {
  // EDIT VAZIFASI: matnni yangilash uchun reja ID va yangi qiymatni qabul qiladi,
  // MongoDB dagi reja hujjatini $set operatori orqali yangilaydi.
  const id = req.body.id;
  const goal = req.body.goal;

  db.collection("plans").updateOne(
    { _id: new mongodb.ObjectId(id) },
    { $set: { reja: goal } },
    function (err, data) {
      res.json({ stat: "success" });
    }
  );
});

app.post("/delete-itam", (req, res) => {
  // DELETE VAZIFASI: reja ID sini qabul qiladi va MongoDB dan shu hujjatni o'chiradi.
  const id = req.body.id;

  db.collection("plans").deleteOne(
    { _id: new mongodb.ObjectId(id)},
    function (err, data) {
      res.json({stat: "success"});
    }
  );
});

app.post("/clear-items", (req, res) => {
  // CLEAR ALL VAZIFASI: plans kolleksiyasidagi barcha reja hujjatlarini o'chiradi.
  db.collection("plans").deleteMany({}, function (err, data) {
    if (err) {
      console.log("Clear all error:", err);
      return res.status(500).json({ stat: "error" });
    }

    res.json({ stat: "success", deletedCount: data.deletedCount });
  });
});

app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
  .find()
  .toArray((err, data) => {
    if(err) {
      console.log(err);
      return res.status(500).send("something went wrong");
    }

    res.render("reja", { plans: data });
  });
});

module.exports = app;