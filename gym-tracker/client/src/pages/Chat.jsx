import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import axios from "axios";

export default function Chat({ currentUserId, friendId }) {
  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const newSocket = io("http://localhost:5000");
    setSocket(newSocket);

    // Register current user
    newSocket.emit("register", currentUserId);

    // Listen for incoming messages
    newSocket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, { ...data, fromMe: false }]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [currentUserId]);

  const sendMessage = () => {
    if (message.trim() === "") return;
    socket.emit("send_message", {
      senderId: currentUserId,
      receiverId: friendId,
      message
    });
    setMessages((prev) => [...prev, { message, fromMe: true, timestamp: new Date() }]);
    setMessage("");
  };

  return (
    <div style={{ background: "#0a0a23", color: "white", minHeight: "100vh", padding: "20px" }}>
      <h2>Chat with Friend</h2>
      <div style={{ background: "#1c1c3c", padding: "15px", borderRadius: "10px", height: "60vh", overflowY: "auto" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.fromMe ? "right" : "left",
              margin: "5px 0"
            }}
          >
            <span style={{
              background: msg.fromMe ? "#4CAF50" : "#333",
              padding: "8px 12px",
              borderRadius: "8px",
              display: "inline-block"
            }}>
              {msg.message}
            </span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: "10px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "5px", border: "none" }}
          placeholder="Type a message..."
        />
        <button onClick={sendMessage} style={{ background: "#0984e3", color: "white", padding: "10px 15px", borderRadius: "5px", border: "none" }}>
          Send
        </button>
      </div>
    </div>
  );
}
