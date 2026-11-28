export const aujourdhui = () => new Date().toISOString().split("T")[0];

export const estEnRetard = (pret) =>
  !pret.rendu && pret.dateRetourPrevue < aujourdhui();