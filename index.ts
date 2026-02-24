import { connectSocket } from "./socket.ts";
import { startMic } from "./mic.ts";
import { setupSpeaker } from "./speaker.ts";

const userId = "rasp-device-" + Date.now();

console.log("🚀 Starting Device Client");

const socket = connectSocket(userId);

socket.on("connect", () => {
  setupSpeaker();
  startMic();
});