# Bitácora — Gestor de tareas

Aplicación full-stack de gestión de tareas con autenticación de usuarios.
Cada usuario registra, edita y da seguimiento a sus propias tareas
(estado, prioridad y fecha límite), protegidas con login por JWT.

```
├── backend/    API REST — Node.js + Express + MongoDB (ya existente)
├── frontend/   Interfaz — React + Vite (nuevo)
└── docs/       Colección de Postman para probar la API
```

## Requisitos

- Node.js 18 o superior
- Una base de datos MongoDB (local o [MongoDB Atlas](https://www.mongodb.com/atlas), gratis)

## 1. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Edita `.env` con tus datos:

```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/bitacora
JWT_SECRET=un-secreto-largo-y-aleatorio
```

Levanta el servidor:

```bash
npm run dev
```

La API queda disponible en `http://localhost:5000/api`.

## 2. Frontend

En otra terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Se abre en `http://localhost:5173`. Por defecto apunta a
`http://localhost:5000/api`; si tu backend corre en otra URL, cámbiala en
`frontend/.env` (`VITE_API_URL`).

## Qué incluye el frontend

- **Registro e inicio de sesión** contra `/api/auth/register` y `/api/auth/login`,
  con el token guardado en `localStorage` y adjuntado automáticamente a
  cada petición (interceptor de axios).
- **Sesión persistente**: al recargar la página, valida el token contra
  `/api/auth/perfil`; si expiró, redirige a login.
- **Rutas protegidas**: el tablero de tareas solo es accesible con sesión
  iniciada.
- **CRUD completo de tareas**: crear, editar, cambiar estado en línea y
  eliminar (con confirmación), contra `/api/tareas`.
- **Filtros y búsqueda** por estado y por texto, sin recargar la página.
- **Detección de tareas vencidas** (fecha límite pasada y no completada).
- **Diseño responsive**, propio, sin librerías de UI genéricas.

## Mejoras aplicadas al backend

- `JWT_SECRET` ahora se valida al iniciar (advierte si falta en vez de
  fallar en silencio en el primer login).
- CORS configurable por `FRONTEND_URL` en `.env` (admite varios orígenes
  separados por coma); si no se define, mantiene el comportamiento
  original y no bloquea nada en desarrollo.
- Se agregó `backend/.env.example` como referencia de las variables
  necesarias.

El resto de la lógica del backend (rutas, controladores, modelos,
middleware de autenticación) se dejó tal cual, porque ya funcionaba
correctamente.

## Probar la API directamente

Importa `docs/postman-collection.json.json` en Postman para probar los
endpoints sin pasar por el frontend.
