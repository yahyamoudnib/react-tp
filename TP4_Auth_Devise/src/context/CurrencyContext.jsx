import { createContext, useContext, useState } from "react";

const CurrencyContext = createContext(null);

const TAUX = { MAD: 1, EUR: 0.092, USD: 0.1 };

export function CurrencyProvider({ children }) {
  const [devise, setDevise] = useState("MAD");

  const formatPrix = (montantEnMAD) =>
    (montantEnMAD * TAUX[devise]).toLocaleString("fr-FR", {
      style: "currency",
      currency: devise,
    });

  return (
    <CurrencyContext.Provider
      value={{ devise, setDevise, formatPrix, devises: Object.keys(TAUX) }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const ctx = useContext(CurrencyContext);
  if (ctx === null) {
    throw new Error("useCurrency doit être utilisé dans un <CurrencyProvider>");
  }
  return ctx;
}