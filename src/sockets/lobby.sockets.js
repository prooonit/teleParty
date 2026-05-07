import { updateLobbyStateService } from "../services/lobby.service.js";

export const handleLobbySockets = (io, socket) => {

  socket.on("join-lobby", ({ code, username }) => {

    socket.join(code);

    console.log(`${username} joined ${code}`);

    socket.to(code).emit("user-joined", {
      username,
      socketId: socket.id,
    });

  });

  socket.on("play_video", async ({ code, time }) => {

    try {

      await updateLobbyStateService(code, {
        isPlaying: true,
        currentTime: time,
      });

      socket.to(code).emit("play_video", { time });

    } catch (error) {

      console.log(error);

    }

  });

  socket.on("pause_video", async ({ code, time }) => {

    try {

      await updateLobbyStateService(code, {
        isPlaying: false,
        currentTime: time,
      });

      socket.to(code).emit("pause_video", { time });

    } catch (error) {

      console.log(error);

    }

  });

  socket.on("change_video", async ({ code, videoId }) => {

    try {

      await updateLobbyStateService(code, {
        videoId,
        currentTime: 0,
        isPlaying: false,
      });

      socket.to(code).emit("change_video", { videoId });

    } catch (error) {

      console.log(error);

    }

  });

  socket.on("disconnect", () => {

    console.log("Disconnected:", socket.id);

  });

};