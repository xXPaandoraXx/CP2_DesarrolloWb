import { useEffect, useMemo, useState } from "react";
import * as tareaService from "../services/tareaService";
import Sidebar from "../components/Sidebar.jsx";
import DonutChart from "../components/DonutChart.jsx";
import "../styles/estadisticas.css";

const COLOR_ESTADO = {
  pendiente: "var(--rust)",
  "en progreso": "var(--amber)",
  completada: "var(--moss)",
};

const COLOR_PRIORIDAD = { alta: "var(--rust)", media: "var(--amber)", baja: "var(--teal)" };

const formatoFecha = (fecha) =>
  fecha
    ? new Date(fecha).toLocaleDateString("es-ES", { day: "2-digit", month: "short", year: "numeric" })
    : "";

export default function Estadisticas() {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    tareaService
      .listarTareas()
      .then(setTareas)
      .catch(() => setError("No se pudieron cargar las tareas. Verifica que el servidor esté activo."))
      .finally(() => setCargando(false));
  }, []);

  const stats = useMemo(() => {
    const porEstado = { pendiente: 0, "en progreso": 0, completada: 0 };
    const porPrioridad = { alta: 0, media: 0, baja: 0 };
    const hoy = new Date(new Date().toDateString());
    let vencidas = [];

    tareas.forEach((t) => {
      porEstado[t.estado] = (porEstado[t.estado] || 0) + 1;
      porPrioridad[t.prioridad] = (porPrioridad[t.prioridad] || 0) + 1;

      if (t.fechaLimite && t.estado !== "completada" && new Date(t.fechaLimite) < hoy) {
        vencidas.push(t);
      }
    });

    vencidas = vencidas.sort((a, b) => new Date(a.fechaLimite) - new Date(b.fechaLimite));

    const total = tareas.length;
    const completadas = porEstado.completada;
    const progreso = total === 0 ? 0 : Math.round((completadas / total) * 100);

    return { porEstado, porPrioridad, vencidas, total, progreso };
  }, [tareas]);

  const datosDona = Object.entries(stats.porEstado).map(([etiqueta, valor]) => ({
    etiqueta,
    valor,
    color: COLOR_ESTADO[etiqueta],
  }));

  const maxPrioridad = Math.max(1, ...Object.values(stats.porPrioridad));

  return (
    <div className="tablero">
      <Sidebar />
      <div className="tablero__contenido">
        <header className="tablero__cabecera">
          <div>
            <p className="mono tablero__fecha">PANEL DE CONTROL</p>
            <h1 className="tablero__saludo">Estadísticas</h1>
          </div>
        </header>

        {error && <p className="error-msg">{error}</p>}

        {cargando ? (
          <p className="mono tablero__estado-vacio">CARGANDO DATOS…</p>
        ) : stats.total === 0 ? (
          <div className="tablero__vacio">
            <p className="mono">SIN DATOS</p>
            <h3>Todavía no tienes tareas registradas.</h3>
          </div>
        ) : (
          <div className="stats">
            <section className="stats__tarjetas">
              <div className="stat-card">
                <span className="mono stat-card__etiqueta">Total</span>
                <span className="stat-card__valor">{stats.total}</span>
              </div>
              <div className="stat-card">
                <span className="mono stat-card__etiqueta">Pendientes</span>
                <span className="stat-card__valor" style={{ color: "var(--rust)" }}>
                  {stats.porEstado.pendiente}
                </span>
              </div>
              <div className="stat-card">
                <span className="mono stat-card__etiqueta">En progreso</span>
                <span className="stat-card__valor" style={{ color: "var(--amber)" }}>
                  {stats.porEstado["en progreso"]}
                </span>
              </div>
              <div className="stat-card">
                <span className="mono stat-card__etiqueta">Completadas</span>
                <span className="stat-card__valor" style={{ color: "var(--moss)" }}>
                  {stats.porEstado.completada}
                </span>
              </div>
              <div className="stat-card">
                <span className="mono stat-card__etiqueta">Vencidas</span>
                <span className="stat-card__valor" style={{ color: "var(--rust)" }}>
                  {stats.vencidas.length}
                </span>
              </div>
            </section>

            <section className="stats__paneles">
              <div className="panel">
                <h3 className="panel__titulo">Distribución por estado</h3>
                <div className="panel__dona">
                  <DonutChart datos={datosDona} />
                  <ul className="dona__leyenda">
                    {datosDona.map((d) => (
                      <li key={d.etiqueta}>
                        <span className="dona__punto" style={{ background: d.color }} />
                        <span className="mono">{d.etiqueta}</span>
                        <span className="mono dona__cifra">{d.valor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="panel">
                <h3 className="panel__titulo">Por prioridad</h3>
                <div className="barras">
                  {Object.entries(stats.porPrioridad).map(([prioridad, valor]) => (
                    <div className="barra" key={prioridad}>
                      <span className="mono barra__etiqueta">{prioridad}</span>
                      <div className="barra__pista">
                        <div
                          className="barra__relleno"
                          style={{
                            width: `${(valor / maxPrioridad) * 100}%`,
                            background: COLOR_PRIORIDAD[prioridad],
                          }}
                        />
                      </div>
                      <span className="mono barra__cifra">{valor}</span>
                    </div>
                  ))}
                </div>

                <h3 className="panel__titulo panel__titulo--espaciado">Progreso general</h3>
                <div className="progreso">
                  <div className="progreso__pista">
                    <div className="progreso__relleno" style={{ width: `${stats.progreso}%` }} />
                  </div>
                  <span className="mono">{stats.progreso}% completado</span>
                </div>
              </div>

              <div className="panel panel--ancho">
                <h3 className="panel__titulo">Tareas vencidas</h3>
                {stats.vencidas.length === 0 ? (
                  <p className="mono panel__vacio">No tienes tareas vencidas. 🎉</p>
                ) : (
                  <ul className="vencidas">
                    {stats.vencidas.map((t) => (
                      <li key={t._id} className="vencidas__item">
                        <span className={`sello sello--${t.prioridad}`}>{t.prioridad}</span>
                        <span className="vencidas__titulo">{t.titulo}</span>
                        <span className="mono vencidas__fecha">venció {formatoFecha(t.fechaLimite)}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}