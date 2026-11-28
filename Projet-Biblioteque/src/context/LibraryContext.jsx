import { createContext, useContext, useReducer, useEffect, useState } from "react";
import { libraryReducer } from "../reducers/libraryReducer";
import { livresInitiaux } from "../data/livresInitiaux";

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [livres, dispatch] = useReducer(libraryReducer, []);
  const [charge, setCharge] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("livres");
    dispatch({
      type: "CHARGER",
      livres: saved ? JSON.parse(saved) : livresInitiaux,
    });
    setCharge(true);
  }, []);

  
  useEffect(() => {
    if (charge) localStorage.setItem("livres", JSON.stringify(livres));
  }, [livres, charge]);

  if (!charge) return <p>Chargement…</p>;

  return (
    <LibraryContext.Provider value={{ livres, dispatch }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (ctx === null) throw new Error("useLibrary doit être dans <LibraryProvider>");
  return ctx;
}