import { Server } from "socket.io";
import { handleLobbySockets } from "./sockets/lobby.sockets.js";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "*" },
  });

  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    handleLobbySockets(io, socket);
  });
};