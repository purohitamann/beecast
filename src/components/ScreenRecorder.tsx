import React, { useState } from "react";
import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";


export default function ScreenRecorder() {
  const [recorder, setRecorder] = useState<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [chunks, setChunks] = useState<Blob[]>([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false, // no audio
      });

      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: "video/webm",
      });

      let localChunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) localChunks.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const blob = new Blob(localChunks, { type: "video/webm" });
        const buffer = await blob.arrayBuffer();
        const bytes = new Uint8Array(buffer);

        // Ask user where to save the file
        const filePath = await save({
          title: "Save Screen Recording",
          defaultPath: "screen-recording.webm",
          filters: [{ name: "Video", extensions: ["webm"] }],
        });

        if (filePath) {
         await writeFile(filePath, bytes);

          alert("Recording saved to " + filePath);
        }

        localChunks = [];
      };

      setRecorder(mediaRecorder);
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Error starting screen recording:", err);
      alert("Screen recording failed or canceled.");
    }
  };

  const stopRecording = () => {
    if (recorder) {
      recorder.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="p-6 flex flex-col gap-4 max-w-md mx-auto">
      <h1 className="text-xl font-semibold">Screen Recorder</h1>

      {!isRecording ? (
        <button
          onClick={startRecording}
          className="bg-green-600 text-white py-2 px-4 rounded"
        >
          Start Screen Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="bg-red-600 text-white py-2 px-4 rounded"
        >
          Stop Recording
        </button>
      )}
    </div>
  );
}
