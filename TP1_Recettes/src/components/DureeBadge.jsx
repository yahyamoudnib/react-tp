export default function DureeBadge({ minutes }) {
  const rapide = minutes < 20;
  return (
    <span className="badge" style={{ background: rapide ? "green" : "orange" }}>
      {rapide ? "Rapide" : "Long"}
    </span>
  );
}