export default function AuthLayout({ eyebrow, titulo, subtitulo, children }) {
  return (
    <div className="auth-shell">
      <aside className="auth-brand">
        <div className="auth-brand__mark">
          <span className="auth-brand__bar" />
          <span className="mono">BITÁCORA</span>
        </div>

        <div className="auth-brand__body">
          <p className="mono auth-brand__eyebrow">REGISTRO DE ACTIVIDAD · 2026</p>
          <h1 className="auth-brand__title">
            Cada tarea,
            <br />
            una entrada.
          </h1>
          <p className="auth-brand__copy">
            Nada se pierde entre pestañas ni notas sueltas. Cada pendiente
            queda asentado, con hora, prioridad y estado, listo para
            despachar.
          </p>
        </div>

        <div className="auth-brand__log mono">
          <p>#014 · alta · en progreso</p>
          <p>#013 · media · pendiente</p>
          <p>#012 · baja · completada</p>
        </div>
      </aside>

      <main className="auth-panel">
        <div className="auth-card">
          <p className="mono auth-card__eyebrow">{eyebrow}</p>
          <h2 className="auth-card__title">{titulo}</h2>
          {subtitulo && <p className="auth-card__subtitulo">{subtitulo}</p>}
          {children}
        </div>
      </main>
    </div>
  );
}
