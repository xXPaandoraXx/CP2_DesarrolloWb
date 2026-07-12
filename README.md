# Bitácora — Gestor de tareas

Aplicación full-stack de gestión de tareas con autenticación de usuarios.
Cada usuario registra, edita y da seguimiento a sus propias tareas
(estado, prioridad y fecha límite), protegidas con login por JWT.

```
├── backend/    API REST — Node.js + Express + MongoDB (ya existente)
├── frontend/   Interfaz — React + Vite (nuevo)
└── docs/       Colección de Postman para probar la API
```

## Tecnologías utilizadas

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express
- **Base de datos:** MongoDB (Mongoose)
- **Autenticación:** JWT (JSON Web Token), bcrypt para encriptar contraseñas
- **Pruebas de API:** Postman
- **Diseño:** Figma
- **Control de versiones:** GitHub

## Requisitos

- Node.js 18 o superior
- Una base de datos MongoDB (local o [MongoDB Atlas](https://www.mongodb.com/atlas), gratis)

```bash
git clone https://github.com/xXPaandoraXx/CP2_DesarrolloWb.git
cd CP2_DesarrolloWb
```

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

El backend corre en `http://localhost:5000`. Los endpoints de la API
están disponibles bajo el prefijo `/api` (por ejemplo,
`http://localhost:5000/api/auth/login`), como se detalla en la sección
de **Endpoints principales** más abajo. Visitar `/api` solo, sin nada
después, no corresponde a ninguna ruta y devuelve un 404 esperado.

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



## Modelo de datos

**Usuario**
| Campo | Tipo | Descripción |
|---|---|---|
| nombre | String | Nombre del usuario (obligatorio) |
| email | String | Correo único (obligatorio) |
| password | String | Contraseña encriptada con bcrypt (mínimo 6 caracteres) |
| createdAt / updatedAt | Date | Generados automáticamente |

**Tarea**
| Campo | Tipo | Descripción |
|---|---|---|
| titulo | String | Título de la tarea (obligatorio) |
| descripcion | String | Descripción de la tarea |
| estado | String | `pendiente`, `en progreso` o `completada` |
| prioridad | String | `baja`, `media` o `alta` |
| fechaLimite | Date | Fecha límite de la tarea |
| usuario | ObjectId | Referencia al usuario dueño de la tarea |
| createdAt / updatedAt | Date | Generados automáticamente |

## Endpoints principales

**Autenticación** (`/api/auth`)

| Método | Endpoint | Descripción | Requiere token |
|---|---|---|---|
| POST | `/register` | Registrar usuario nuevo | No |
| POST | `/login` | Iniciar sesión | No |
| GET | `/perfil` | Obtener datos del usuario autenticado | Sí |
| GET | `/usuario/:id` | Obtener usuario por ID | Sí |

**Tareas** (`/api/tareas`) — todas requieren token

| Método | Endpoint | Descripción |
|---|---|---|
| POST | `/` | Crear tarea |
| GET | `/` | Listar tareas del usuario autenticado |
| GET | `/:id` | Obtener una tarea por ID |
| PUT | `/:id` | Actualizar tarea |
| DELETE | `/:id` | Eliminar tarea |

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

## Qué incluye el backend

- Registro y login con JWT, contraseñas encriptadas con bcrypt
- Validación de longitud de contraseña (mínimo 6 caracteres) verificada
  **antes** de encriptar, ya que una vez hasheado el valor siempre mide
  lo mismo y el `minlength` del modelo no puede detectarlo por sí solo
- Middleware de protección de rutas privadas (verifica el token en
  cada petición a rutas protegidas)
- CRUD completo de tareas, cada una vinculada a su usuario dueño
- Verificación de propiedad: un usuario no puede ver, editar ni eliminar
  tareas de otro usuario (responde error 403)
- Manejo de errores centralizado (rutas no encontradas y errores
  generales)
- Arquitectura organizada por responsabilidades: modelos, controladores,
  rutas y middleware separados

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
- **Formularios controlados y validados**: no permiten guardar una tarea
  sin título ni descripción.
- **Filtros y búsqueda** por estado y por texto, sin recargar la página.
- **Panel de estadísticas**: total de tareas, distribución por estado y
  prioridad, detección de tareas vencidas.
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

## Evidencias del proyecto

Dentro de `docs/` se incluyen:

- `postman-collection.json` — colección de Postman con los endpoints
  probados, incluyendo casos de éxito y de error (credenciales
  inválidas, token faltante o inválido, contraseña corta, acceso a
  tareas de otro usuario, etc.)
- `usuarios.json` — exportación de la colección `usuarios` de MongoDB
- `tareas.json` — exportación de la colección `tareas` de MongoDB


## Probar la API directamente

Importa `docs/postman-collection.json.json` en Postman para probar los
endpoints sin pasar por el frontend.
