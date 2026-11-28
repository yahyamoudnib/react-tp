export default function StatCard({ titre, valeur, alerte = false }) {
  return (
    <div className={alerte ? "stat alerte" : "stat"}>
      <p className="stat-titre">{titre}</p>
      <p className="stat-valeur">{valeur}</p>
    </div>
  );
}