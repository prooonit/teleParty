import { createLobbyService, getLobbyByCodeService, joinLobbyService} from "../services/lobby.service.js"; 





export const createLobby= async (req, res) => {
    try{
        if(!req.body.socketId){
            return res.status(400).json({ error: "socketId is required" });
        }
        const { socketId , username } = req.body;
        const lobby = await createLobbyService({ socketId, username });
        res.status(201).json(lobby);
    }
    catch(error){
        res.status(500).json({ error: error.message });
    }
}

export const joinLobby = async (req, res) => {
    try{
        if(!req.body.code || !req.body.username || !req.body.SocketId){
            return res.status(400).json({ error: "code, name and socketId are required" });
        }
        const { code, username, SocketId } = req.body;
        const lobby = await joinLobbyService({ code, username, SocketId });
        res.status(200).json(lobby);

    }
    catch(error){
       res.status(404).json({ error: error.message });
    }
}

export const getLobby = async (req, res) => {
  try {
    const lobby = await getLobbyByCodeService(req.params.code);
    res.json(lobby);
  } catch (err) {
    res.status(404).json({ error: err.message });
  }
};