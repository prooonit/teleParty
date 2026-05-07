import express from "express";
import { createLobby, getLobby, joinLobby } from "../controllers/lobby.controller.js";

const router = express.Router();

router.post("/create", createLobby);
router.post("/join", joinLobby);
router.get("/:code", getLobby);


export default router;  