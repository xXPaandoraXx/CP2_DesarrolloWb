import { createContext, useEffect, useState, useCallback } from "react";
import * as authService from "../services/authService";

// eslint-disable-next-line react-refresh/only-export-components -- el contexto y su hook viven juntos a propósito
export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const guardado = localStorage.getItem("bitacora_usuario");
    return guardado ? JSON.parse(guardado) : null;
  });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    // Al montar, si hay token, confirmamos que siga siendo válido
    // pidiendo el perfil. Si falla, cerramos la sesión local.
    const token = localStorage.getItem("bitacora_token");
    if (!token) {
      // Difiere el setState al siguiente tick para no ejecutarlo de forma
      // síncrona dentro del cuerpo del efecto.
      queueMicrotask(() => setCargando(false));
      return;
    }
    authService
      .obtenerPerfil()
      .then((perfil) => {
        setUsuario(perfil);
        localStorage.setItem("bitacora_usuario", JSON.stringify(perfil));
      })
      .catch(() => {
        setUsuario(null);
        localStorage.removeItem("bitacora_token");
        localStorage.removeItem("bitacora_usuario");
      })
      .finally(() => setCargando(false));
  }, []);

  const guardarSesion = (data) => {
    const { token, ...perfil } = data;
    localStorage.setItem("bitacora_token", token);
    localStorage.setItem("bitacora_usuario", JSON.stringify(perfil));
    setUsuario(perfil);
  };

  const login = async (credenciales) => {
    const data = await authService.iniciarSesion(credenciales);
    guardarSesion(data);
    return data;
  };

  const registrar = async (datos) => {
    const data = await authService.registrar(datos);
    guardarSesion(data);
    return data;
  };

  const logout = useCallback(() => {
    localStorage.removeItem("bitacora_token");
    localStorage.removeItem("bitacora_usuario");
    setUsuario(null);
  }, []);

  return (
    <AuthContext.Provider value={{ usuario, cargando, login, registrar, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


