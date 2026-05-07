import express from "express";
import cors from "cors";
import lobbyRoutes from "./routes/lobby.routes.js";

const app = express();
app.use(cors('*'));
app.use(express.json());

app.use("/api/lobby",lobbyRoutes);

export default app;