import { getSocket } from "./socket.ts";
let Speaker: any;

if (process.platform === "linux") {
  Speaker = require("speaker");
}

export function setupSpeaker() {
  const socket = getSocket();

  socket.on("tts-audio-bytes", ({ audio }) => {

    if (process.platform !== "linux") {
    console.log("Received TTS (skipping playback on PC)");
    return;
  }

    console.log("🔊 Playing TTS");

    const buffer = Buffer.from(audio, "base64");

    const speaker = new Speaker({
      channels: 1,
      bitDepth: 16,
      sampleRate: 16000
    });

    speaker.write(buffer);
  });
}