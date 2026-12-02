console.log("Web Serverni boshlash");

const express = require("express");
const http = require("http");
const fs = require("fs");

const app = express();

let user;

fs.readFile("database/user.json", "utf8", (error, data) => {
  if (error) {
    console.log("ERROR:", error);
    return;
  }

  user = JSON.parse(data);
});

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("views", "views");
app.set("view engine", "ejs");

app.post("/creat-itam", (request, response) => {
  response.send("<h1>WELCOME TO IT WORLD</h1>");
});

app.get("/", (request, response) => {
  response.render("harid", { user });
});

app.get("/author", (request, response) => {
  response.render("author", { user });
});

const server = http.createServer(app);
const port = process.env.PORT || 3000;

server.listen(port, () => {
  console.log(`The server is running successfully on port: ${port}`);
});



