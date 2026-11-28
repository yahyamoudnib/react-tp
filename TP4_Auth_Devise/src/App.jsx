import { AuthProvider } from "./context/AuthContext";
import { CurrencyProvider } from "./context/CurrencyContext";
import Layout from "./components/Layout";
import Shop from "./components/Shop";
import "./App.css";

export default function App() {
  return (
    <AuthProvider>
      <CurrencyProvider>
        {/* Layout et Shop ne reçoivent plus user ni devise */}
        <Layout>
          <Shop />
        </Layout>
      </CurrencyProvider>
    </AuthProvider>
  );
}