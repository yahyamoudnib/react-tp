import { Outlet } from "react-router-dom";
import Stepper from "./Stepper";

export default function CommandeLayout() {
  return (
    <div>
      <Stepper />
      <Outlet />
    </div>
  );
}