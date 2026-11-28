export default function Resultat({ state, dispatch }) {
  const { score, questions, historique } = state;
  const pourcentage = Math.round((score / questions.length) * 100);
  const ratees = historique.filter((h) => !h.juste);

  let message = "Continue à réviser !";
  if (pourcentage >= 75) message = "Excellent 🎉";
  else if (pourcentage >= 50) message = "Bien, peut mieux faire";

  return (
    <div>
      <h2>Résultat</h2>
      <p>
        Score : {score} / {questions.length} ({pourcentage} %)
      </p>
      <p>{message}</p>

      {ratees.length > 0 && (
        <>
          <h3>Questions ratées</h3>
          <ul className="ratees">
            {ratees.map((h) => (
              <li key={h.question.id}>
                {h.question.question}
                <br />
                <small>
                  Bonne réponse : {h.question.choix[h.question.bonneReponse]}
                </small>
              </li>
            ))}
          </ul>
        </>
      )}

      <button onClick={() => dispatch({ type: "RECOMMENCER" })}>
        Recommencer
      </button>
    </div>
  );
}