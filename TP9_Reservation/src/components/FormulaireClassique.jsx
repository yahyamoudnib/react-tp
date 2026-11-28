import { useState } from "react";

export default function FormulaireClassique() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [erreurs, setErreurs] = useState({});

  const valider = () => {
    const e = {};
    if (!nom) e.nom = "Le nom est obligatoire";
    else if (nom.length < 3) e.nom = "3 caractères minimum";

    if (!telephone) e.telephone = "Le téléphone est obligatoire";
    else if (!/^0[67]\d{8}$/.test(telephone))
      e.telephone = "10 chiffres commençant par 06 ou 07";

    setErreurs(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (valider()) {
      alert(`OK : ${nom} — ${telephone}`);
      setNom("");
      setTelephone("");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nom complet"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />
      {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}

      <input
        placeholder="Téléphone"
        value={telephone}
        onChange={(e) => setTelephone(e.target.value)}
      />
      {erreurs.telephone && <p className="erreur">{erreurs.telephone}</p>}

      <button type="submit">Envoyer</button>
    </form>
  );
}