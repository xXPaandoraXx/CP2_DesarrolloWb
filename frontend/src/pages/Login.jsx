import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import AuthLayout from "../components/AuthLayout.jsx";
import "../styles/auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const enviar = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.mensaje || "No se pudo iniciar sesión. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="ACCESO"
      titulo="Inicia sesión"
      subtitulo="Retoma tu bitácora donde la dejaste."
    >
      {error && <p className="error-msg">{error}</p>}
      <form onSubmit={enviar}>
        <div className="campo">
          <label htmlFor="email">Correo</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="tu@correo.com"
            value={form.email}
            onChange={cambiar}
            required
          />
        </div>
        <div className="campo">
          <label htmlFor="password">Contraseña</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={form.password}
            onChange={cambiar}
            required
          />
        </div>
        <button className="boton boton--amber" type="submit" disabled={enviando}>
          {enviando ? "Verificando…" : "Entrar"}
        </button>
      </form>
      <p className="auth-card__pie">
        ¿No tienes cuenta? <Link to="/registro">Regístrate</Link>
      </p>
    </AuthLayout>
  );
}
