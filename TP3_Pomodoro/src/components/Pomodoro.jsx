import { useState, useRef, useEffect } from "react";

const TRAVAIL = 25 * 60;
const PAUSE = 5 * 60;

export default function Pomodoro() {
  const [secondesRestantes, setSecondesRestantes] = useState(TRAVAIL);
  const [mode, setMode] = useState("travail"); 
  const [enCours, setEnCours] = useState(false);
  const [sessions, setSessions] = useState(0);

  
  const intervalRef = useRef(null);
  const alarmeRef = useRef(null);

  const demarrer = () => {
    if (intervalRef.current !== null) return;
    setEnCours(true);
    intervalRef.current = setInterval(() => {
      setSecondesRestantes((s) => s - 1);
    }, 1000);
  };

  const arreter = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setEnCours(false);
  };

  const reinitialiser = () => {
    arreter();
    setMode("travail");
    setSecondesRestantes(TRAVAIL);
  };

  useEffect(() => {
    if (secondesRestantes > 0) return;

    arreter();
    alarmeRef.current.play();

    if (mode === "travail") {
      setSessions((n) => n + 1);
      setMode("pause");
      setSecondesRestantes(PAUSE);
    } else {
      setMode("travail");
      setSecondesRestantes(TRAVAIL);
    }
  }, [secondesRestantes]);

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    document.title = `${format(secondesRestantes)} - ${mode}`;
  }, [secondesRestantes, mode]);

  return (
    <div>
      <h2>{mode === "travail" ? "Travail" : "Pause"}</h2>
      <p className="temps">{format(secondesRestantes)}</p>

      <button onClick={demarrer} disabled={enCours}>Démarrer</button>
      <button onClick={arreter}>Pause</button>
      <button onClick={reinitialiser}>Réinitialiser</button>

      <p>Sessions terminées : {sessions}</p>

      <audio ref={alarmeRef} src="/alarme.mp3" />
    </div>
  );
}

// Format mm:ss
function format(total) {
  const m = String(Math.floor(total / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return `${m}:${s}`;
}