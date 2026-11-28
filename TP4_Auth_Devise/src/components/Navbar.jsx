import UserMenu from "./UserMenu";
import { useCurrency } from "../context/CurrencyContext";

export default function Navbar() {
  const { devise, setDevise, devises } = useCurrency();

  return (
    <nav className="navbar">
      <strong>MaBoutique</strong>

      <div className="navbar-droite">
        <select value={devise} onChange={(e) => setDevise(e.target.value)}>
          {devises.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <UserMenu />
      </div>
    </nav>
  );
}