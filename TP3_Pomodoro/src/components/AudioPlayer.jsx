import { useRef } from "react";

export default function AudioPlayer() {
  const audioRef = useRef(null);

  const lecture = () => audioRef.current.play();
  const pause = () => audioRef.current.pause();
  const stop = () => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };
  const changerVolume = (e) => {
    audioRef.current.volume = e.target.value;
  };

  return (
    <div>
      <h2>Lecteur audio</h2>
      {/* pas d'attribut controls */}
      <audio ref={audioRef} src="/musique.mp3" />

      <button onClick={lecture}>▶ Lecture</button>
      <button onClick={pause}>⏸ Pause</button>
      <button onClick={stop}>⏹ Stop</button>

      <div>
        <label>Volume : </label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          defaultValue="1"
          onChange={changerVolume}
        />
      </div>
    </div>
  );
}