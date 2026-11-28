import { useReducer } from "react";
import { quizReducer, etatInitial } from "./reducers/quizReducer";
import QuestionCard from "./components/QuestionCard";
import Resultat from "./components/Resultat";
import "./App.css";

export default function App() {
  const [state, dispatch] = useReducer(quizReducer, etatInitial);
  const { statut, questions, index, reponseChoisie } = state;

  return (
    <div className="app">
      <h1>Quiz JavaScript</h1>

      {statut === "accueil" && (
        <div>
          <p>{questions.length} questions t'attendent.</p>
          <button onClick={() => dispatch({ type: "DEMARRER" })}>
            Commencer
          </button>
        </div>
      )}

      {statut === "en_cours" && (
        <>
          <p>
            Question {index + 1} / {questions.length}
          </p>
          <div className="barre">
            <div
              className="progression"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            />
          </div>

          <QuestionCard
            question={questions[index]}
            reponseChoisie={reponseChoisie}
            dispatch={dispatch}
          />

          {/* Suivante seulement après une réponse */}
          {reponseChoisie !== null && (
            <button onClick={() => dispatch({ type: "SUIVANTE" })}>
              {index === questions.length - 1 ? "Voir le résultat" : "Suivante"}
            </button>
          )}
        </>
      )}

      {statut === "termine" && <Resultat state={state} dispatch={dispatch} />}
    </div>
  );
}