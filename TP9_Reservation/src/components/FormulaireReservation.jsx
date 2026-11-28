import { useForm } from "react-hook-form";
import { useState } from "react";

const PRIX_CHAMBRE = { simple: 400, double: 600, suite: 1200 };
const PRIX_PETIT_DEJ = 80; // par nuit

const aujourdhui = () => new Date().toISOString().split("T")[0];

export default function FormulaireReservation() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      chambre: "simple",
      personnes: 2,
      petitDej: false,
    },
  });

  const [recap, setRecap] = useState(null);

  const arrivee = watch("arrivee");
  const depart = watch("depart");
  const chambre = watch("chambre");
  const petitDej = watch("petitDej");

  let nuits = 0;
  if (arrivee && depart) {
    const diff = new Date(depart) - new Date(arrivee);
    nuits = Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  }

  const total =
    nuits * PRIX_CHAMBRE[chambre] + (petitDej ? nuits * PRIX_PETIT_DEJ : 0);

  const onSubmit = async (data) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setRecap({ ...data, nuits, total });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Nom */}
      <label>Nom complet</label>
      <input
        {...register("nom", {
          required: "Le nom est obligatoire",
          minLength: { value: 3, message: "3 caractères minimum" },
        })}
      />
      {errors.nom && <p className="erreur">{errors.nom.message}</p>}

      {/* Téléphone */}
      <label>Téléphone</label>
      <input
        {...register("telephone", {
          required: "Le téléphone est obligatoire",
          pattern: {
            value: /^0[67]\d{8}$/,
            message: "10 chiffres commençant par 06 ou 07",
          },
        })}
      />
      {errors.telephone && <p className="erreur">{errors.telephone.message}</p>}

      {/* Date d'arrivée */}
      <label>Date d'arrivée</label>
      <input
        type="date"
        {...register("arrivee", {
          required: "La date d'arrivée est obligatoire",
          validate: (v) =>
            v >= aujourdhui() || "La date ne peut pas être dans le passé",
        })}
      />
      {errors.arrivee && <p className="erreur">{errors.arrivee.message}</p>}

      {/* Date de départ */}
      <label>Date de départ</label>
      <input
        type="date"
        {...register("depart", {
          required: "La date de départ est obligatoire",
          validate: (v) =>
            !arrivee ||
            v > arrivee ||
            "Le départ doit être après la date d'arrivée",
        })}
      />
      {errors.depart && <p className="erreur">{errors.depart.message}</p>}

      {/* Type de chambre */}
      <label>Type de chambre</label>
      <div className="radios">
        <label>
          <input type="radio" value="simple" {...register("chambre")} /> Simple (400 DH)
        </label>
        <label>
          <input type="radio" value="double" {...register("chambre")} /> Double (600 DH)
        </label>
        <label>
          <input type="radio" value="suite" {...register("chambre")} /> Suite (1 200 DH)
        </label>
      </div>

      {/* Nombre de personnes */}
      <label>Nombre de personnes</label>
      <input
        type="number"
        {...register("personnes", {
          required: "Le nombre de personnes est obligatoire",
          valueAsNumber: true,
          min: { value: 1, message: "Minimum 1 personne" },
          max: { value: 4, message: "Maximum 4 personnes" },
        })}
      />
      {errors.personnes && <p className="erreur">{errors.personnes.message}</p>}

      {/* Petit-déjeuner */}
      <label className="check">
        <input type="checkbox" {...register("petitDej")} />
        Petit-déjeuner (+ 80 DH par nuit)
      </label>

      {/* Calcul en direct */}
      <div className="resume">
        <p>Nombre de nuits : <strong>{nuits}</strong></p>
        <p>Prix total : <strong>{total.toLocaleString("fr-FR")} DH</strong></p>
      </div>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Envoi en cours…" : "Réserver"}
      </button>

      {/* Récapitulatif */}
      {recap && (
        <div className="recap">
          <h3>Réservation confirmée ✅</h3>
          <ul>
            <li>Nom : {recap.nom}</li>
            <li>Téléphone : {recap.telephone}</li>
            <li>Du {recap.arrivee} au {recap.depart} ({recap.nuits} nuits)</li>
            <li>Chambre : {recap.chambre}</li>
            <li>Personnes : {recap.personnes}</li>
            <li>Petit-déjeuner : {recap.petitDej ? "Oui" : "Non"}</li>
            <li>Total : {recap.total.toLocaleString("fr-FR")} DH</li>
          </ul>
        </div>
      )}
    </form>
  );
}