import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useLibrary } from "../context/LibraryContext";

const ANNEE_COURANTE = new Date().getFullYear();

export default function AjoutLivre() {
  const { dispatch } = useLibrary();
  const navigate = useNavigate();
  const titreRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { ref: registerRef, ...titreProps } = register("titre", {
    required: "Le titre est obligatoire",
    minLength: { value: 2, message: "2 caractères minimum" },
  });

  useEffect(() => {
    document.title = "BiblioApp — Ajouter un livre";
    titreRef.current.focus(); 
  }, []);

  const onSubmit = (data) => {
    dispatch({ type: "AJOUTER_LIVRE", livre: data });
    navigate("/livres", { state: { message: `Livre « ${data.titre} » ajouté` } });
  };

  return (
    <div>
      <h1>Ajouter un livre</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Titre</label>
        <input
          {...titreProps}
          ref={(el) => {
            registerRef(el);
            titreRef.current = el;
          }}
        />
        {errors.titre && <p className="erreur">{errors.titre.message}</p>}

        <label>Auteur</label>
        <input {...register("auteur", { required: "L'auteur est obligatoire" })} />
        {errors.auteur && <p className="erreur">{errors.auteur.message}</p>}

        <label>Genre</label>
        <input {...register("genre", { required: "Le genre est obligatoire" })} />
        {errors.genre && <p className="erreur">{errors.genre.message}</p>}

        <label>Année</label>
        <input
          type="number"
          {...register("annee", {
            required: "L'année est obligatoire",
            valueAsNumber: true,
            max: { value: ANNEE_COURANTE, message: `Maximum ${ANNEE_COURANTE}` },
          })}
        />
        {errors.annee && <p className="erreur">{errors.annee.message}</p>}

        <div>
          <button type="button" onClick={() => navigate(-1)}>Retour</button>
          <button type="submit">Ajouter</button>
        </div>
      </form>
    </div>
  );
}