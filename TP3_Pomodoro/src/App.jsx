import AudioPlayer from "./components/AudioPlayer";
import Pomodoro from "./components/Pomodoro";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <h1>Pomodoro & Audio</h1>
      <Pomodoro />
      <hr />
      <AudioPlayer />
    </div>
  );
}