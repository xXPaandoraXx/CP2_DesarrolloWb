import { useState } from "react";

const ESTADO_CLASE = {
  pendiente: "entrada--pendiente",
  "en progreso": "entrada--progreso",
  completada: "entrada--completada",
};

const PRIORIDAD_ETIQUETA = { alta: "ALTA", media: "MEDIA", baja: "BAJA" };

const formatoFecha = (fecha) =>
  fecha
    ? new Date(fecha).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : null;

export default function TaskCard({ numero, tarea, onEditar, onEliminar, onCambiarEstado }) {
  const [confirmando, setConfirmando] = useState(false);
  const vencida =
    tarea.fechaLimite &&
    tarea.estado !== "completada" &&
    new Date(tarea.fechaLimite) < new Date(new Date().toDateString());

  return (
    <article className={`entrada ${ESTADO_CLASE[tarea.estado]}`}>
      <div className="entrada__lomo" />
      <div className="entrada__cuerpo">
        <header className="entrada__cabecera">
          <span className="mono entrada__numero">#{String(numero).padStart(3, "0")}</span>
          <span className={`sello sello--${tarea.prioridad}`}>
            {PRIORIDAD_ETIQUETA[tarea.prioridad]}
          </span>
          {vencida && <span className="etiqueta-vencida mono">VENCIDA</span>}
        </header>

        <h3 className="entrada__titulo">{tarea.titulo}</h3>
        {tarea.descripcion && <p className="entrada__descripcion">{tarea.descripcion}</p>}

        <footer className="entrada__pie">
          <select
            className="entrada__estado-select mono"
            value={tarea.estado}
            onChange={(e) => onCambiarEstado(tarea._id, e.target.value)}
          >
            <option value="pendiente">pendiente</option>
            <option value="en progreso">en progreso</option>
            <option value="completada">completada</option>
          </select>

          {tarea.fechaLimite && (
            <span className="mono entrada__fecha">vence {formatoFecha(tarea.fechaLimite)}</span>
          )}

          <div className="entrada__acciones">
            <button className="entrada__accion" onClick={() => onEditar(tarea)}>
              Editar
            </button>
            {!confirmando ? (
              <button
                className="entrada__accion entrada__accion--peligro"
                onClick={() => setConfirmando(true)}
              >
                Eliminar
              </button>
            ) : (
              <span className="entrada__confirmar">
                <button
                  className="entrada__accion entrada__accion--peligro"
                  onClick={() => onEliminar(tarea._id)}
                >
                  Confirmar
                </button>
                <button className="entrada__accion" onClick={() => setConfirmando(false)}>
                  Cancelar
                </button>
              </span>
            )}
          </div>
        </footer>
      </div>
    </article>
  );
}
