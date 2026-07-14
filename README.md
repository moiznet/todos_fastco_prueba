# Mis Tareas — Prueba Técnica Full Stack

Aplicación web para gestionar tareas personales (TODO list). Permite crear, listar, editar, marcar como completadas y eliminar tareas, con filtro por estado y búsqueda por título.

El proyecto está dividido en dos carpetas independientes:

```
FASTCO/
├── backend/     API REST con Node.js, Express y SQLite
└── frontend/    Interfaz web con React y Vite
```

## Tecnologías utilizadas

**Backend**
- Node.js + Express
- SQLite (better-sqlite3)
- cors

**Frontend**
- React (Vite)
- CSS plano (sin librerías de estilos)
- Fetch API para consumir el backend

## Requisitos previos

- Node.js 18 o superior
- npm

## Instalación y ejecución

Hay que levantar el backend y el frontend por separado, cada uno en su propia terminal.

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

El servidor queda corriendo en **http://localhost:3001**.

La base de datos SQLite se crea sola la primera vez que arrancás el server (`backend/data/todos.db`), no hace falta configurar nada a mano.

Para confirmar que quedó levantado:
```bash
curl http://localhost:3001/api/health
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

La app queda disponible en **http://localhost:5173**.

> El backend debe estar corriendo antes de abrir el frontend, ya que la app le pide los datos apenas carga.

## Endpoints disponibles

Base URL: `http://localhost:3001/api`

| Método | Endpoint          | Descripción                                  |
|--------|--------------------|-----------------------------------------------|
| GET    | `/todos`           | Lista todas las tareas. Acepta `?status=pending\|completed` y `?search=texto` |
| GET    | `/todos/:id`        | Obtiene una tarea por id                     |
| POST   | `/todos`           | Crea una tarea (`title` obligatorio, `description` opcional) |
| PUT    | `/todos/:id`        | Actualiza una tarea (`title`, `description` y/o `completed`) |
| DELETE | `/todos/:id`        | Elimina una tarea                            |

Todas las respuestas siguen el mismo formato:
```json
{ "success": true, "data": { ... } }
{ "success": false, "error": "mensaje del error" }
```



## Modelo de datos

Tabla `todos`:

| Campo          | Tipo    | Descripción                          |
|----------------|---------|----------------------------------------|
| id             | INTEGER | Identificador único, autoincremental  |
| title          | TEXT    | Título de la tarea (obligatorio)      |
| description    | TEXT    | Detalle opcional                      |
| completed      | INTEGER | 0 = pendiente, 1 = completada         |
| created_at     | TEXT    | Fecha de creación                     |
| updated_at     | TEXT    | Fecha de última modificación          |

## Decisiones técnicas

- **better-sqlite3 en vez de sqlite3**: API síncrona, más simple de leer para un CRUD chico como este, sin tener que manejar callbacks ni promesas extra en cada query.
- **Un solo archivo `index.js` en el backend**: para una prueba de este alcance, separar en controladores/servicios/rutas agregaba capas innecesarias. Todo el CRUD queda a la vista en un solo lugar, fácil de seguir.
- **`completed` como `0`/`1` en la base**: SQLite no tiene tipo booleano nativo. El frontend lo traduce a `true`/`false` para el checkbox, y el backend lo vuelve a convertir a `0`/`1` antes de guardar.
- **Filtro y búsqueda resueltos en el backend** (`?status=` y `?search=` en `GET /todos`): evita traer todas las tareas al frontend y filtrarlas ahí, la base ya devuelve solo lo necesario.
- **Sin ORM**: para el tamaño del proyecto, escribir el SQL directo con `db.prepare()` es más simple de entender y depurar que agregar una capa de ORM.

## Funcionalidades

- [x] Listar tareas
- [x] Crear tarea
- [x] Editar tarea
- [x] Marcar como completada / pendiente
- [x] Eliminar tarea
- [x] Validación de campos obligatorios (frontend y backend)
- [x] Mensajes de éxito y error
- [x] Filtro por estado (todas / pendientes / completadas)
- [x] Búsqueda por título
- [x] Manejo de errores y tarea inexistente (404)


