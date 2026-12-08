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

app.get("/", (req, res) => {
  res.render("reja");
});

app.post("/creat-itam", (req, res) => {
  console.log("user entered /create-item");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({ reja: new_reja }, (err, data) =>{
    if (err) {
      console.log(err);
      res.end("something went wrong");
    } else {
      res.end("seccessfully added");
    }
  }); 
});

module.exports = app;