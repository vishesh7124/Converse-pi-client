import { io, Socket } from "socket.io-client";

let socket: Socket;

export function connectSocket(userId: string) {
  socket = io("http://localhost:4000", {
    transports: ["websocket"],
    query: { userId }
  });

  socket.on("connect", () => {
    console.log("✅ Connected to backend");
  });

  socket.on("disconnect", () => {
    console.log("❌ Disconnected from backend");
  });

  return socket;
}

export function getSocket() {
  return socket;
}