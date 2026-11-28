import { useAuth } from "../context/AuthContext";

export default function UserMenu() {
  const { user, login, logout } = useAuth();

  const handleLogin = () => {
    const nom = window.prompt("Votre nom ? (tapez 'admin' pour être admin)");
    if (nom && nom.trim()) login(nom.trim());
  };

  if (!user) {
    return <button onClick={handleLogin}>Se connecter</button>;
  }

  return (
    <div className="user-menu">
      <span>Bonjour {user.nom}</span>
      {user.role === "admin" && <a href="#admin">Administration</a>}
      <button onClick={logout}>Déconnexion</button>
    </div>
  );
}