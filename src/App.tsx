import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import ScreenRecorder from "./components/ScreenRecorder";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="bg-[#ffe88a] w-screen h-screen">
     <h1 className="">Beecast</h1>
  <ScreenRecorder />
    </main>
  );
}

export default App;
