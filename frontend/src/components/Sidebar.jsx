import { NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const iniciales = (nombre = "") =>
  nombre
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("") || "?";

export default function Sidebar() {
  const { usuario, logout } = useAuth();

  return (
    <aside className="rail">
      <div className="rail__brand" title="Bitácora">
        <span className="rail__bar" />
      </div>

      <nav className="rail__nav">
        <NavLink to="/" end className="rail__nav-item" title="Tablero">
          📋
        </NavLink>
        <NavLink to="/estadisticas" className="rail__nav-item" title="Estadísticas">
          📊
        </NavLink>
      </nav>

      <div className="rail__spacer" />

      <div className="rail__usuario" title={usuario?.email}>
        <span className="rail__avatar">{iniciales(usuario?.nombre)}</span>
      </div>
      <button className="rail__salir" onClick={logout} title="Cerrar sesión">
        ⏻
      </button>
    </aside>
  );
}