console.log ("Web Serverni boshlash");
const express = require("express");
const app = express() 
const http = require("http");


// 1: Kirish code  
app.use(express.static("public")); // public papkasidagi CSS, JS va rasmlarni brauzerga ochadi.
 app.use(express.json()); // JSON formatidagi ma'lumotlarni o‘qiydi.
 app.use(express.urlencoded({ extended: true })); // HTML formadan kelgan ma'lumotlarni o‘qiydi.

// 2 Session code

// 3 View code 
app.set("views", "views"); // HTML (EJS) fayllari joylashgan papkani belgilaydi.
app.set("view engine", "ejs"); //Express'ga EJS template engine ishlatishini bildiradi.

//views — sahifalar saqlanadigan papka. ejs — HTML ichida JavaScript ishlatish imkonini beradi.

// 4 Routing code
app.get("/hello", function (req, res) { 
    res.end("<h1>WELCOME TO IT  WORLD<h1>"); 
}); // app.get => get sorivni qabul qiladi..
    // "/" => asosiy sahifa home page..

    app.get("/gifts", function (req, res) { 
    res.end("<h1>You are i n IT world<h1>"); 
}); 

const server = http.createServer(app); // server yaratsih va ishga tushrish http server yaratadi va express appni unga  ulaydi
let PORT = 3000; // server ishlaydigan portni unga ulaydi..
server.listen(PORT, function () { 
 console.log(`The server is running successfully on port: ${PORT}`); 
}); /// serverni  3000 PORT da ishga tiushiradi..



