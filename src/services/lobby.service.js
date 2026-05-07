import {Lobby} from '../models/lobby.models.js';
import { nanoid } from 'nanoid';

export const createLobbyService = async ({username,socketId}) =>{
    const code = nanoid(6);
    const lobby =await Lobby.create({
        code ,
        host:socketId,
    });
    lobby.users.push({SocketId:socketId, username:username });
    return lobby;
}

export const joinLobbyService= async ({code, username, SocketId} )=>{
    const lobby = await Lobby.findOne({ code });
    console.log(lobby);
  if (!lobby) {
    throw new Error("Lobby not found");
  }

  lobby.users.push({SocketId:SocketId, username:username });
  await lobby.save();

  return lobby;
}

export const updateLobbyStateService = async (code, data) => {
  const lobby = await Lobby.findOne({ code });

  if (!lobby) throw new Error("Lobby not found");

  Object.assign(lobby, data);
  await lobby.save();

  return lobby;
};

export const getLobbyByCodeService = async (code) => {
  const lobby = await Lobby.findOne({ code });
  if (!lobby) throw new Error("Lobby not found");
  return lobby;
};