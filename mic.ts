//@ts-ignore
import mic from "mic";
import { getSocket } from "./socket.ts";

export function startMic() {

  if (process.platform !== "linux") {
    console.log("🎤 Mic disabled (not Linux environment)");
    return;
  }

  const micInstance = mic({
    rate: "16000",
    channels: "1",
    debug: false,
    fileType: "raw"
  });

  const micInputStream = micInstance.getAudioStream();

  micInputStream.on("data", (data: Buffer) => {
    const socket = getSocket();
    if (!socket?.connected) return;

    socket.emit("transcribe-audio", {
      audioData: Array.from(new Int16Array(data.buffer)),
      mimeType: "audio/pcm",
      sampleRate: 16000,
      timestamp: Date.now()
    });
  });

  micInputStream.on("error", (err: any) => {
    console.error("Mic Error:", err);
  });

  micInstance.start();
  console.log("🎤 Mic started (Linux)");
}