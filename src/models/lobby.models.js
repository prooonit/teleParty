import mongoose from "mongoose";
import { Socket } from "socket.io";

const lobbySchema = new mongoose.Schema({
  code: {
    type: String,
    required: true,
    unique: true
  },
  host: {
    type: String,
    required: true
  },
  videoId:{ type: String ,default: "" },
  isPlaying: { type: Boolean, default: false },
  currentTime: { type: Number, default: 0 },

  users: [
    {
      SocketId: { type: String, required: true },
      username: { type: String, required: true }
},], 
},
{
  timestamps: true
});

export  const Lobby = mongoose.model("Lobby", lobbySchema);