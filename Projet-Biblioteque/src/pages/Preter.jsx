import { useForm } from "react-hook-form";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";
import { aujourdhui } from "../utils/dates";

export default function Preter() {
  const { id } = useParams();
  const { livres, dispatch } = useLibrary();
  const navigate = useNavigate();
  const livre = livres.find((l) => l.id === Number(id));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  if (!livre) {
    return (
      <div>
        <h2>Livre introuvable</h2>
        <Link to="/livres">← Retour au catalogue</Link>
      </div>
    );
  }

  if (!livre.disponible) {
    return (
      <div>
        <h2>« {livre.titre} » est déjà prêté</h2>
        <Link to={`/livres/${livre.id}`}>← Retour à la fiche</Link>
      </div>
    );
  }

  const onSubmit = ({ eleve, dateRetourPrevue }) => {
    dispatch({ type: "PRETER", id: livre.id, eleve, dateRetourPrevue });
    navigate(`/livres/${livre.id}`, {
      state: { message: `Livre prêté à ${eleve}` },
    });
  };

  return (
    <div>
      <h1>Prêter « {livre.titre} »</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Nom de l'élève</label>
        <input {...register("eleve", { required: "Le nom est obligatoire" })} />
        {errors.eleve && <p className="erreur">{errors.eleve.message}</p>}

        <label>Date de retour prévue</label>
        <input
          type="date"
          {...register("dateRetourPrevue", {
            required: "La date est obligatoire",
            validate: (v) => v > aujourdhui() || "La date doit être dans le futur",
          })}
        />
        {errors.dateRetourPrevue && (
          <p className="erreur">{errors.dateRetourPrevue.message}</p>
        )}

        <div>
          <button type="button" onClick={() => navigate(-1)}>Retour</button>
          <button type="submit">Confirmer le prêt</button>
        </div>
      </form>
    </div>
  );
}