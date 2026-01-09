import { io } from "socket.io-client";
import { Socket } from "socket.io-client";
import "./App.css";
import { useEffect, useRef, useState } from "react";

interface User {
  text: string,
  senderId: string
}

function App() {
  const socketRef = useRef<Socket | null>(null);
  const [input, setInput] = useState<string>("");
  const [currentUserId, setCurrentUerId] = useState<string>("");
  const [messages, setMessages] = useState<User[]>([]);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:3000");
    const socket = socketRef.current;

    if (!socket) return;

    socket.on("connect", () => {
      setCurrentUerId(socket.id!);
      console.log("WS Connected");
    });

    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    })

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);


  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    socketRef.current?.emit("send-message", {
      text: input,
      senderId: currentUserId
    });
    setInput("");
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  }

  return (
    <div className="chat-app">

      <div className="chat-body">
        {messages &&
          messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.senderId == currentUserId ? "sent" : "received"
                }`}
            >
              {msg.text}
            </div>
          ))
        }

        <div ref={bottomRef} ></div>

      </div>

      <div className="chat-input">
        <input type="text" placeholder="Type a message..."
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          value={input}
        />
        <button
          onClick={sendMessage}
        >Send</button>
      </div>

    </div>
  );
}

export default App;
