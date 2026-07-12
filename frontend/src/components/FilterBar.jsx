const ESTADOS = [
  { valor: "todas", etiqueta: "Todas" },
  { valor: "pendiente", etiqueta: "Pendiente" },
  { valor: "en progreso", etiqueta: "En progreso" },
  { valor: "completada", etiqueta: "Completada" },
];

export default function FilterBar({ filtro, setFiltro, busqueda, setBusqueda, conteos }) {
  return (
    <div className="filtros">
      <div className="filtros__chips">
        {ESTADOS.map((e) => (
          <button
            key={e.valor}
            className={`chip ${filtro === e.valor ? "chip--activo" : ""}`}
            onClick={() => setFiltro(e.valor)}
          >
            {e.etiqueta}
            <span className="chip__contador mono">{conteos[e.valor] ?? 0}</span>
          </button>
        ))}
      </div>
      <input
        className="filtros__buscar"
        type="search"
        placeholder="Buscar entrada…"
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
    </div>
  );
}
