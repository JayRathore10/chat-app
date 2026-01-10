import { Server ,Socket } from "socket.io";

export const registerSocketHandler = (io : Server)=>{
  io.on("connection" , (socket : Socket)=>{

    console.log("Client Connected" , socket.id);

    socket.on("send-message" , ({text , senderId})=>{

      // send to other
      socket.broadcast.emit("receive-message", {
        text  , 
        senderId
      } )  ;

      // send to sender 
      socket.emit("receive-message", {
        text, 
        senderId
      });
    });
  });
}

///