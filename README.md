# Feria Andina · Módulo 1

Proyecto full stack de ejemplo de la capacitación **Feria Andina**, con productos, pedidos y cooperativas. Incluye una API REST, una SPA en React y PostgreSQL, y se usó además para comparar el trabajo de dos agentes de IA (Antigravity y Cursor) sobre la función `calcularTotal`.

## Stack

| Capa | Tecnologías |
|---|---|
| Frontend (`web/`) | React 19, TypeScript, Vite 8, Redux Toolkit, React Redux |
| Backend (`api/`) | Node.js, Express 5, TypeScript, `tsx`, `pg`, `dotenv` |
| Base de datos | PostgreSQL 16 (Docker Compose) |
| Tooling | ESLint, Vitest (ramas de comparación), `concurrently` |

## Estructura

```text
.
├── api/                  # API REST (Express + TypeScript)
│   └── src/index.ts
├── web/                  # SPA (React + Vite + Redux Toolkit)
├── docs/
│   ├── comparativa-m1.md # Comparativa de agentes
│   └── evidencias/       # Capturas de evidencia
├── .github/              # Instrucciones para GitHub Copilot
├── compose.yaml          # PostgreSQL 16
├── .env.example          # Variables de entorno de ejemplo
├── AGENTS.md             # Convenciones del proyecto
└── package.json          # Scripts raíz
```

## Requisitos

- Node.js **>= 22.12** (probado con 26.13)
- npm
- Docker Desktop (para PostgreSQL)

## Puesta en marcha

1. Clonar e instalar dependencias (cada paquete tiene las suyas):

   ```bash
   git clone https://github.com/juanjujuy/modulo1.git
   cd modulo1

   npm install
   npm install --prefix api
   npm install --prefix web
   ```

2. Crear el archivo de entorno a partir del ejemplo:

   ```bash
   cp .env.example .env
   ```

   En Windows (PowerShell):

   ```powershell
   Copy-Item .env.example .env
   ```

   Completar `DB_NAME`, `DB_USER` y `DB_PASSWORD`.

3. Levantar PostgreSQL:

   ```bash
   npm run db:up
   ```

4. Iniciar API y frontend en paralelo:

   ```bash
   npm run dev
   ```

   - API: http://localhost:3000
   - Web: http://localhost:5173

5. Detener la base:

   ```bash
   npm run db:down
   ```

> `npm run db:down` conserva los datos (volumen `postgres_data`). Para borrarlos: `docker compose down -v`.

## Variables de entorno

| Variable | Descripción |
|---|---|
| `DB_HOST` | Host de PostgreSQL (`localhost`) |
| `DB_PORT` | Puerto (`5432`) |
| `DB_NAME` | Nombre de la base |
| `DB_USER` | Usuario |
| `DB_PASSWORD` | Contraseña |

`compose.yaml` usa estas variables. `.env` está ignorado por git y nunca se commitea.

> La API carga `.env` con `dotenv/config` desde su directorio de ejecución (`api/`), mientras que Docker Compose lee el `.env` de la raíz. Si necesitás variables propias de la API, creá `api/.env` (también ignorado).

## Scripts

| Comando | Descripción |
|---|---|
| `npm run dev` | Levanta API y web con recarga en caliente |
| `npm run db:up` | Levanta PostgreSQL en Docker |
| `npm run db:down` | Detiene PostgreSQL |
| `npm run build --prefix web` | Compila el frontend |
| `npm run lint --prefix web` | Ejecuta ESLint |
| `npm test --prefix web` | Ejecuta Vitest (solo en las ramas de comparación) |

## API

Por ahora expone un único endpoint de salud:

```text
GET /  →  { "mensaje": "API de Feria Andina funcionando" }
```

El puerto se toma de `PORT` (por defecto `3000`). La conexión a PostgreSQL todavía no está implementada.

## Comparativa de agentes (M1)

El repositorio se usó para comparar dos agentes de IA sobre la misma tarea (`calcularTotal`):

| Rama | Contenido |
|---|---|
| `main` | Base del proyecto, comparativa y evidencias |
| `agente/antigravity` | Implementación de `calcularTotal` y tests con Vitest |
| `agente/cursor` | Implementación de `calcularTotal` y tests con Vitest |

- Comparativa completa: [`docs/comparativa-m1.md`](docs/comparativa-m1.md)
- Evidencias: [`docs/evidencias/`](docs/evidencias/)
- Tarea: cálculo del total de un carrito con precios, cantidades y descuentos.

## Convenciones

Definidas en [`AGENTS.md`](AGENTS.md):

- TypeScript estricto, sin `any`.
- Nombres del dominio en español (`producto`, `pedido`, `cooperativa`).
- Commits con Conventional Commits (`feat:`, `fix:`, `docs:`, `test:`).
- No agregar dependencias sin avisar.
- No leer ni modificar `.env`.
- No cambiar la estructura de carpetas.

## Notas

- `main` todavía no tiene suite de tests: `npm test` en la raíz es un placeholder. Los tests de `calcularTotal` viven en las ramas de comparación.
- Las capturas de `docs/evidencias/` documentan las sesiones con cada agente.
