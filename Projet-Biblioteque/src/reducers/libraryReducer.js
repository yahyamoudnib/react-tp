import { aujourdhui } from "../utils/dates";

export function libraryReducer(state, action) {
  switch (action.type) {
    case "CHARGER":
      return action.livres;

    case "AJOUTER_LIVRE":
      return [
        ...state,
        { ...action.livre, id: Date.now(), disponible: true, prets: [] },
      ];

    case "SUPPRIMER_LIVRE":
      return state.filter((l) => l.id !== action.id);

    case "PRETER":
      return state.map((l) =>
        l.id === action.id
          ? {
              ...l,
              disponible: false,
              prets: [
                ...l.prets,
                {
                  eleve: action.eleve,
                  dateSortie: aujourdhui(),
                  dateRetourPrevue: action.dateRetourPrevue,
                  rendu: false,
                },
              ],
            }
          : l
      );

    case "RENDRE":
      return state.map((l) =>
        l.id === action.id
          ? {
              ...l,
              disponible: true,
              prets: l.prets.map((p) => (p.rendu ? p : { ...p, rendu: true })),
            }
          : l
      );

    default:
      throw new Error(`Action inconnue : ${action.type}`);
  }
}