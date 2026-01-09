import app from "./app";
import { connectDB } from "./configs/db.config";
import {Server} from "socket.io";
import http from "http";
import { registerSocketHandler } from "./socket";

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server , {
  cors : {
    origin :"http://localhost:5173", 
    methods: ["GET" ,"POST"]
  }
});

registerSocketHandler(io);

// Connect DB locally 
connectDB();

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
