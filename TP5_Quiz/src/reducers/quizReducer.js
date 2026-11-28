import { questions as questionsBase } from "../data/questions";

export const etatInitial = {
  statut: "accueil", // "accueil" | "en_cours" | "termine"
  questions: questionsBase,
  index: 0,
  reponseChoisie: null,
  score: 0,
  historique: [],
};

// Bonus: mélange sans modifier le tableau source
function melanger(tableau) {
  const copie = [...tableau];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

export function quizReducer(state, action) {
  switch (action.type) {
    case "DEMARRER":
      return {
        ...etatInitial,
        statut: "en_cours",
        questions: melanger(questionsBase),
      };

    case "REPONDRE": {
      // On ne peut pas répondre deux fois
      if (state.reponseChoisie !== null) return state;

      const question = state.questions[state.index];
      const juste = action.choix === question.bonneReponse;

      return {
        ...state,
        reponseChoisie: action.choix,
        score: juste ? state.score + 1 : state.score,
        historique: [
          ...state.historique,
          { question, choix: action.choix, juste },
        ],
      };
    }

    case "SUIVANTE": {
      const derniere = state.index === state.questions.length - 1;
      return {
        ...state,
        index: derniere ? state.index : state.index + 1,
        reponseChoisie: null,
        statut: derniere ? "termine" : "en_cours",
      };
    }

    case "RECOMMENCER":
      return etatInitial;

    default:
      throw new Error(`Action inconnue : ${action.type}`);
  }
}