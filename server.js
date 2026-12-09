const http = require("http");
const mongodb = require("mongodb");

let db;
const connectionString =
  "mongodb+srv://jackjra674_db_user:JACK6670@cluster0.mub8nve.mongodb.net/reja";

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 5000,
    connectTimeoutMS: 5000,
  },
  (err, client) => {
    if (err) console.log("ERROR on connection MongoDB", err);
    else {
      console.log("MongoDB connection succeed");
      module.exports = client;
      const app = require("./app");
      const server = http.createServer(app);
      let PORT = 3000;
      server.listen(PORT, () => {
        console.log(
          `The server is running successfully on port: ${PORT},  http://localhost:${PORT}`,
        );
      });
    }
  },
);





