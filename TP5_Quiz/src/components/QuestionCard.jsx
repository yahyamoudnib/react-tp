export default function QuestionCard({ question, reponseChoisie, dispatch }) {
  const aRepondu = reponseChoisie !== null;

  const classe = (i) => {
    if (!aRepondu) return "choix";
    if (i === question.bonneReponse) return "choix juste";
    if (i === reponseChoisie) return "choix faux";
    return "choix";
  };

  return (
    <div>
      <h2>{question.question}</h2>
      {question.choix.map((c, i) => (
        <button
          key={i}
          className={classe(i)}
          disabled={aRepondu}
          onClick={() => dispatch({ type: "REPONDRE", choix: i })}
        >
          {c}
        </button>
      ))}
    </div>
  );
}