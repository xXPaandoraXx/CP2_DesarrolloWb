import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/useAuth";
import * as tareaService from "../services/tareaService";
import Sidebar from "../components/Sidebar.jsx";
import FilterBar from "../components/FilterBar.jsx";
import TaskCard from "../components/TaskCard.jsx";
import TaskModal from "../components/TaskModal.jsx";
import "../styles/dashboard.css";

const HOY = new Date().toLocaleDateString("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export default function Dashboard() {
  const { usuario } = useAuth();
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [filtro, setFiltro] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [tareaEnEdicion, setTareaEnEdicion] = useState(null);

  const cargarTareas = async () => {
    setError("");
    try {
      const data = await tareaService.listarTareas();
      setTareas(data);
    } catch {
      setError("No se pudieron cargar las tareas. Verifica que el servidor esté activo.");
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    // Carga inicial de tareas al montar el tablero.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- patrón estándar de fetch-on-mount
    cargarTareas();
  }, []);

  // Numeramos las entradas por orden de creación (la más antigua es #001),
  // tal como en una bitácora real, sin importar el orden de visualización.
  const numeracion = useMemo(() => {
    const ordenAsc = [...tareas].sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );
    const mapa = new Map();
    ordenAsc.forEach((t, i) => mapa.set(t._id, i + 1));
    return mapa;
  }, [tareas]);

  const conteos = useMemo(() => {
    const base = { todas: tareas.length, pendiente: 0, "en progreso": 0, completada: 0 };
    tareas.forEach((t) => {
      base[t.estado] = (base[t.estado] || 0) + 1;
    });
    return base;
  }, [tareas]);

  const visibles = useMemo(() => {
    return tareas.filter((t) => {
      const pasaFiltro = filtro === "todas" || t.estado === filtro;
      const texto = busqueda.trim().toLowerCase();
      const pasaBusqueda =
        !texto ||
        t.titulo.toLowerCase().includes(texto) ||
        (t.descripcion || "").toLowerCase().includes(texto);
      return pasaFiltro && pasaBusqueda;
    });
  }, [tareas, filtro, busqueda]);

  const abrirNueva = () => {
    setTareaEnEdicion(null);
    setModalAbierto(true);
  };

  const abrirEdicion = (tarea) => {
    setTareaEnEdicion({ ...tarea, _numero: numeracion.get(tarea._id) });
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setTareaEnEdicion(null);
  };

  const guardar = async (datos) => {
    if (tareaEnEdicion) {
      const actualizada = await tareaService.actualizarTarea(tareaEnEdicion._id, datos);
      setTareas((prev) => prev.map((t) => (t._id === actualizada._id ? actualizada : t)));
    } else {
      const nueva = await tareaService.crearTarea(datos);
      setTareas((prev) => [nueva, ...prev]);
    }
    cerrarModal();
  };

  const cambiarEstado = async (id, estado) => {
    const anterior = tareas;
    setTareas((prev) => prev.map((t) => (t._id === id ? { ...t, estado } : t)));
    try {
      await tareaService.actualizarTarea(id, { estado });
    } catch {
      setTareas(anterior);
    }
  };

  const eliminar = async (id) => {
    const anterior = tareas;
    setTareas((prev) => prev.filter((t) => t._id !== id));
    try {
      await tareaService.eliminarTarea(id);
    } catch {
      setTareas(anterior);
    }
  };

  return (
    <div className="tablero">
      <Sidebar />

      <div className="tablero__contenido">
        <header className="tablero__cabecera">
          <div>
            <p className="mono tablero__fecha">{HOY.toUpperCase()}</p>
            <h1 className="tablero__saludo">
              Bitácora de {usuario?.nombre?.split(" ")[0] || "tareas"}
            </h1>
          </div>
          <button className="boton boton--amber tablero__nueva" onClick={abrirNueva}>
            + Nueva entrada
          </button>
        </header>

        <FilterBar
          filtro={filtro}
          setFiltro={setFiltro}
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          conteos={conteos}
        />

        {error && <p className="error-msg">{error}</p>}

        {cargando ? (
          <p className="mono tablero__estado-vacio">CARGANDO REGISTROS…</p>
        ) : visibles.length === 0 ? (
          <div className="tablero__vacio">
            <p className="mono">SIN ENTRADAS</p>
            <h3>
              {tareas.length === 0
                ? "Tu bitácora está en blanco."
                : "Nada coincide con este filtro."}
            </h3>
            <p>
              {tareas.length === 0
                ? "Registra tu primera tarea para empezar a llevar el control."
                : "Prueba con otro estado o borra la búsqueda."}
            </p>
            {tareas.length === 0 && (
              <button className="boton boton--amber" onClick={abrirNueva}>
                + Nueva entrada
              </button>
            )}
          </div>
        ) : (
          <div className="tablero__lista">
            {visibles.map((tarea) => (
              <TaskCard
                key={tarea._id}
                tarea={tarea}
                numero={numeracion.get(tarea._id)}
                onEditar={abrirEdicion}
                onEliminar={eliminar}
                onCambiarEstado={cambiarEstado}
              />
            ))}
          </div>
        )}
      </div>

      {modalAbierto && (
        <TaskModal tarea={tareaEnEdicion} onGuardar={guardar} onCerrar={cerrarModal} />
      )}
    </div>
  );
}
