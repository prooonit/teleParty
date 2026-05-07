import http from "http";
import dotenv from "dotenv";
import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";
import { initSocket } from "./src/socketServer.js";

dotenv.config();

const server = http.createServer(app);

initSocket(server);
connectDB();

const PORT = process.env.PORT;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT} 🚀`);
});