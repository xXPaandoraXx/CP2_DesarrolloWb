import { Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

export default function RutaProtegida({ children }) {
  const { usuario, cargando } = useAuth();

  if (cargando) {
    return (
      <div className="pantalla-carga">
        <span className="mono">CARGANDO SESIÓN…</span>
      </div>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
