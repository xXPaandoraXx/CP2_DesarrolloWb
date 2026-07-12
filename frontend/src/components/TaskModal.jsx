import { useEffect, useState } from "react";

const VACIO = {
  titulo: "",
  descripcion: "",
  estado: "pendiente",
  prioridad: "media",
  fechaLimite: "",
};

export default function TaskModal({ tarea, onGuardar, onCerrar }) {
  const [form, setForm] = useState(VACIO);
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    // Sincroniza el formulario con la tarea recibida (crear vs. editar).
    if (tarea) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sincronización de props a estado local del formulario
      setForm({
        titulo: tarea.titulo || "",
        descripcion: tarea.descripcion || "",
        estado: tarea.estado || "pendiente",
        prioridad: tarea.prioridad || "media",
        fechaLimite: tarea.fechaLimite ? tarea.fechaLimite.slice(0, 10) : "",
      });
    } else {
      setForm(VACIO);
    }
  }, [tarea]);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    if (!form.titulo.trim()) {
      setError("El título es obligatorio.");
      return;
    }
    setError("");
    setGuardando(true);
    try {
      await onGuardar({ ...form, fechaLimite: form.fechaLimite || null });
    } catch (err) {
      setError(err.response?.data?.mensaje || "No se pudo guardar la entrada.");
      setGuardando(false);
    }
  };

  return (
    <div className="modal-fondo" onMouseDown={onCerrar}>
      <div className="modal-caja" onMouseDown={(e) => e.stopPropagation()}>
        <p className="mono auth-card__eyebrow">
          {tarea ? `EDITANDO #${String(tarea._numero ?? "").padStart(3, "0")}` : "NUEVA ENTRADA"}
        </p>
        <h2 className="auth-card__title">{tarea ? "Editar tarea" : "Registrar tarea"}</h2>

        {error && <p className="error-msg">{error}</p>}

        <form onSubmit={enviar}>
          <div className="campo">
            <label htmlFor="titulo">Título</label>
            <input
              id="titulo"
              name="titulo"
              value={form.titulo}
              onChange={cambiar}
              placeholder="¿Qué hay que hacer?"
              autoFocus
              required
            />
          </div>

          <div className="campo">
            <label htmlFor="descripcion">Descripción</label>
            <textarea
              id="descripcion"
              name="descripcion"
              value={form.descripcion}
              onChange={cambiar}
              placeholder="Detalles, contexto, enlaces…"
            />
          </div>

          <div className="campo-fila">
            <div className="campo">
              <label htmlFor="estado">Estado</label>
              <select id="estado" name="estado" value={form.estado} onChange={cambiar}>
                <option value="pendiente">Pendiente</option>
                <option value="en progreso">En progreso</option>
                <option value="completada">Completada</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="prioridad">Prioridad</label>
              <select id="prioridad" name="prioridad" value={form.prioridad} onChange={cambiar}>
                <option value="baja">Baja</option>
                <option value="media">Media</option>
                <option value="alta">Alta</option>
              </select>
            </div>
          </div>

          <div className="campo">
            <label htmlFor="fechaLimite">Fecha límite (opcional)</label>
            <input
              id="fechaLimite"
              name="fechaLimite"
              type="date"
              value={form.fechaLimite}
              onChange={cambiar}
            />
          </div>

          <div className="modal-acciones">
            <button type="button" className="boton" onClick={onCerrar}>
              Cancelar
            </button>
            <button type="submit" className="boton boton--amber" disabled={guardando}>
              {guardando ? "Guardando…" : tarea ? "Guardar cambios" : "Crear tarea"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
