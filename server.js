require("dotenv").config();

const http = require("http");
const { MongoClient } = require("mongodb");

const connectionString = process.env.MONGODB_URI;
const PORT = process.env.PORT || 3000;

async function startServer() {
  if (!connectionString) {
    console.error("MONGODB_URI .env faylda topilmadi");
    process.exit(1);
  }

  const client = new MongoClient(connectionString);

  try {
    await client.connect();
    console.log("MongoDB connection succeed");

    const db = client.db("reja");
    module.exports = { db: () => db };

    const app = require("./app");
    const server = http.createServer(app);

    server.listen(PORT, () => {
      console.log(`The server is running successfully on port: http://localhost:${PORT}`);
    });

    process.on("SIGINT", async () => {
      await client.close();
      process.exit(0);
    });
  } catch (error) {
    console.error("ERROR on connection MongoDB", error);
    await client.close().catch(() => {});
    process.exit(1);
  }
}

startServer();






