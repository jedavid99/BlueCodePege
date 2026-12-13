# Blue Codes — Especificación del Backend

> **Documento para el programador que vaya a construir el backend.**
> Es la fuente de verdad: todo lo que aquí se define debe implementarse tal cual.
> Si algo contradice al frontend, **avísanos antes de implementar** (ver §13).

| | |
|---|---|
| **Proyecto** | Blue Codes — landing + panel de administración |
| **Frontend actual** | React 19 + Vite + TypeScript + Tailwind (SPA estática) |
| **Backend a construir** | Python 3.12 + FastAPI + PostgreSQL 16 |
| **Idioma del contrato** | Español (los mensajes de API también) |
| **Versión del doc** | 1.0 — 2026-12-13 |

---

## 1. Contexto y objetivo

Hoy la aplicación funciona **sin backend**: todos los datos viven en `localStorage` del navegador.
El objetivo es sustituir ese almacén por una API real, **sin romper el frontend**.

Hay **5 almacenes** que hay que migrar (nombres reales de `localStorage`):

| Clave `localStorage` | Qué guarda | Fuente en el código |
|---|---|---|
| `bc-inbox` | Mensajes del formulario de contacto | `src/store/inbox.ts` |
| `bc-team` | Colaboradores del equipo | `src/store/team.ts` |
| `bc-site` | Ajustes completos de la landing | `src/store/site.ts` |
| `bc-admin-profile` | Perfil y preferencias del admin | `src/admin/profile.ts` |
| `bc-admin-password` | Contraseña del admin (demo) | `src/admin/auth.ts` |
| *(en memoria, no se persiste)* | Proyectos y clientes | `src/admin/store.tsx` |
| *(en memoria, no se persiste)* | Empresas cliente con logo | `src/admin/companies.ts` |
| `bc-lang` | Idioma de la landing (`es`/`en`/`pt`) | `src/i18n/index.ts` |
| `bc-projects-view` | Preferencia de vista tabla/fichas | `src/admin/pages/Proyectos.tsx` |
| `bc-admin-sidebar` | Preferencia de sidebar | `src/admin/AdminLayout.tsx` |

> **`bc-projects-view` y `bc-admin-sidebar` NO se migran**: son preferencias de UI del navegador.
> **`bc-lang` se migra** (§8.4).

---

## 2. Stack, requisitos y estructura

### 2.1 Stack obligatorio

- **Python 3.12**, **FastAPI**, **Uvicorn** (gunicorn + uvicorn workers en producción).
- **PostgreSQL 16**.
- **SQLAlchemy 2.0** (estilo `Mapped[...]` / `mapped_column`) + **Alembic** para migraciones.
- **Pydantic v2** para schemas de entrada/salida.
- **Passlib + bcrypt** para contraseñas; **python-jose** (o PyJWT) para JWT.
- **python-multipart** para subida de archivos.
- **httpx** solo para tests.
- **pytest** + **pytest-asyncio**.

Opcionales pero recomendados: `slowapi` (rate limit), `python-dotenv`.

### 2.2 Estructura de carpetas

```
backend/
├── alembic/
│   └── versions/
├── app/
│   ├── main.py              # create_app(), CORS, routers, manejo global de errores
│   ├── config.py            # Settings con pydantic-settings (DATABASE_URL, SECRET_KEY…)
│   ├── db.py                # engine, SessionLocal, get_db dependency
│   ├── models/              # SQLAlchemy
│   │   ├── user.py
│   │   ├── project.py
│   │   ├── client.py
│   │   ├── message.py
│   │   ├── collaborator.py
│   │   ├── company.py
│   │   └── site.py
│   ├── schemas/             # Pydantic (uno por modelo)
│   ├── api/                 # routers
│   │   ├── auth.py
│   │   ├── projects.py
│   │   ├── clients.py
│   │   ├── messages.py
│   │   ├── collaborators.py
│   │   ├── companies.py
│   │   ├── site.py
│   │   ├── profile.py
│   │   ├── dashboard.py
│   │   └── media.py
│   ├── services/            # lógica de negocio (tickets, email, storage)
│   ├── security.py          # hash, JWT, dependencias get_current_user
│   └── seed.py              # datos iniciales (§11)
├── media/                   # imágenes subidas (o bucket S3/R2)
├── tests/
├── .env.example
├── requirements.txt
└── Dockerfile
```

### 2.3 Configuración (`.env.example`)

```env
DATABASE_URL=postgresql+psycopg://bluecodes:***@localhost:5432/bluecodes
SECRET_KEY=cambiar-en-produccion
ACCESS_TOKEN_EXPIRE_MINUTES=43200        # 30 días (§5.4)
MEDIA_DIR=./media
PUBLIC_BASE_URL=http://localhost:8000    # para URLs de imágenes devueltas
CORS_ORIGINS=http://localhost:5173,https://bluecodes.dev
ADMIN_EMAIL=admin@bluecodes.dev          # semilla del admin
ADMIN_PASSWORD=bluecodes2026             # semilla, obligatorio cambiarla en prod
SMTP_URL=                                # vacío = no enviar email (modo demo)
```

### 2.4 Convención de respuestas

- Éxito: el recurso en sí (GET) o el recurso actualizado (POST/PUT/PATCH).
- Colecciones: `{"items": [...], "total": N}` (§4.1).
- Error: `{"detail": "mensaje en español"}` con el código HTTP adecuado.
  FastAPI ya lo hace con `HTTPException`; usar **siempre** mensajes en español,
  ya que se muestran tal cual en la interfaz (`toast` del panel).
- Fechas: **ISO 8601** en UTC (`2026-12-18T00:00:00Z`). El frontend ya parsea `YYYY-MM-DD`.
- Campos de fecha **solo día** (proyectos `due`): tipo `date`, se serializa `YYYY-MM-DD`.
- Timestamps de creación de mensajes/clientes: el frontend usa **milisegundos epoch**
  (`createdAt: number`). Ver §4.2 — se aceptan y se devuelven en ms para no romper la UI.

---

## 3. Modelo de datos (DDL)

Nombres de columna **en snake_case**; el frontend espera los campos en **camelCase**
(§4.2 explica el mapeo: se puede devolver camelCase directamente con un serializador).

```sql
-- ============================================================ USUARIOS / ADMIN
CREATE TABLE users (
  id            BIGSERIAL PRIMARY KEY,
  email         CITEXT UNIQUE NOT NULL,          -- si no hay extensión citext: varchar + LOWER unique
  password_hash TEXT NOT NULL,                   -- bcrypt
  name          TEXT NOT NULL,
  role          TEXT NOT NULL DEFAULT 'admin',   -- 'admin' | 'editor'
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at TIMESTAMPTZ,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Preferencias del panel (antes bc-admin-profile)
CREATE TABLE admin_profiles (
  user_id           BIGINT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  language          TEXT NOT NULL DEFAULT 'es',        -- 'es' | 'en'
  timezone          TEXT NOT NULL DEFAULT 'America/Argentina/Buenos_Aires',
  notif_new_message    BOOLEAN NOT NULL DEFAULT TRUE,
  notif_delivery_alert BOOLEAN NOT NULL DEFAULT TRUE,
  notif_weekly_summary  BOOLEAN NOT NULL DEFAULT FALSE,
  notif_follow_up       BOOLEAN NOT NULL DEFAULT TRUE,
  pref_density      TEXT NOT NULL DEFAULT 'comoda',    -- 'comoda' | 'compacta'
  pref_demo_hints   BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================ PROYECTOS
CREATE TYPE project_status AS ENUM
  ('planificacion','en-curso','en-pausa','bloqueado','completado');

CREATE TABLE projects (
  id          TEXT PRIMARY KEY,                 -- 'p-001'… ver §4.3 (prefijo + correlativo)
  name        TEXT NOT NULL,
  client      TEXT NOT NULL,                    -- nombre libre (coincide con companies.name)
  category    TEXT NOT NULL,                    -- sector, valor libre del catálogo CATEGORIES
  summary     TEXT NOT NULL DEFAULT '',
  image       TEXT NOT NULL DEFAULT '',         -- ruta pública /media/… o /images/…
  demo_url    TEXT NOT NULL DEFAULT '',
  tech        TEXT[] NOT NULL DEFAULT '{}',     -- texto[] ya que es string[]
  status      project_status NOT NULL DEFAULT 'planificacion',
  progress    SMALLINT NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  budget      INTEGER NOT NULL DEFAULT 0,       -- USD enteros
  due         DATE,                             -- entrega; NULL = sin fecha
  lead        TEXT NOT NULL DEFAULT '',         -- responsable (nombre libre)
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX projects_status_idx ON projects(status);
CREATE INDEX projects_due_idx    ON projects(due);

-- ============================================================ CLIENTES (pipeline comercial)
CREATE TYPE client_status AS ENUM
  ('posible','presupuesto','aprobado','activo','historial','descartado');
CREATE TYPE client_source AS ENUM
  ('formulario','referido','linkedin','outbound','evento','otro');

CREATE TABLE clients (
  id         TEXT PRIMARY KEY,                  -- 'c-001'…
  name       TEXT NOT NULL,                     -- persona de contacto
  company    TEXT NOT NULL,
  email      TEXT NOT NULL DEFAULT '',
  phone      TEXT NOT NULL DEFAULT '',
  sector     TEXT NOT NULL DEFAULT '',
  website    TEXT NOT NULL DEFAULT '',
  status     client_status NOT NULL DEFAULT 'posible',
  source     client_source NOT NULL DEFAULT 'otro',
  budget     INTEGER NOT NULL DEFAULT 0,        -- USD; 0 = sin cuantificar
  notes      TEXT NOT NULL DEFAULT '',
  ticket     TEXT,                              -- '#BC-REQ-4819' si vino de la bandeja
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX clients_status_idx ON clients(status);

-- ============================================================ MENSAJES (bandeja)
CREATE TABLE messages (
  id           TEXT PRIMARY KEY,                -- 'm-…' (§4.3)
  ticket       TEXT NOT NULL UNIQUE,            -- '#BC-REQ-4819'
  name         TEXT NOT NULL,
  email        TEXT NOT NULL,
  company      TEXT NOT NULL DEFAULT '',
  budget       TEXT NOT NULL DEFAULT '18000-40000',   -- value del <select>
  project_type TEXT NOT NULL DEFAULT 'saas',          -- 'saas'|'cloud'|'mobile'|'security'
  message      TEXT NOT NULL,
  nda          BOOLEAN NOT NULL DEFAULT FALSE,
  is_read      BOOLEAN NOT NULL DEFAULT FALSE,
  is_demo      BOOLEAN NOT NULL DEFAULT FALSE,        -- mensaje de ejemplo precargado
  created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX messages_read_idx ON messages(is_read);
CREATE INDEX messages_created_idx ON messages(created_at DESC);

-- ============================================================ COLABORADORES (equipo)
CREATE TYPE collaborator_status AS ENUM ('activo','colaboracion','baja');

CREATE TABLE collaborators (
  id         TEXT PRIMARY KEY,                  -- 't-alex'…
  name       TEXT NOT NULL,
  role       TEXT NOT NULL DEFAULT '',
  badge      TEXT NOT NULL DEFAULT '',
  quote      TEXT NOT NULL DEFAULT '',
  tags       TEXT[] NOT NULL DEFAULT '{}',
  photo      TEXT NOT NULL DEFAULT '',
  email      TEXT NOT NULL DEFAULT '',
  linkedin   TEXT NOT NULL DEFAULT '',
  joined_at  TEXT NOT NULL DEFAULT '',          -- 'YYYY-MM' (string a propósito)
  status     collaborator_status NOT NULL DEFAULT 'activo',
  featured   BOOLEAN NOT NULL DEFAULT TRUE,     -- ¿aparece en la landing?
  notes      TEXT NOT NULL DEFAULT '',          -- interno, NO se publica
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================ EMPRESAS (logos)
CREATE TABLE companies (
  name       TEXT PRIMARY KEY,                  -- 'Nova Bank Corp'
  logo       TEXT NOT NULL DEFAULT '',
  sector     TEXT NOT NULL DEFAULT '',
  domain     TEXT NOT NULL DEFAULT '',
  since      SMALLINT
);

-- ============================================================ AJUSTES DE LA LANDING
-- Una sola fila (id = 1). Guardamos el JSON completo: el editor cambia de forma.
CREATE TABLE site_settings (
  id          SMALLINT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  payload     JSONB NOT NULL,                   -- objeto completo tipo SiteSettings
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_by  BIGINT REFERENCES users(id)
);
```

> **¿Por qué `JSONB` para la landing?** Porque el editor (`src/admin/pages/LandingEditor.tsx`)
> permite añadir/quitar items, reordenar y renombrar secciones; un esquema relacional rígido
> obligaría a migrar el esquema cada vez que se añade un campo. El `payload` se valida con
> Pydantic (§6.3) antes de guardar, así que no se mete basura.

---

## 4. Contrato de la API

**Prefijo base: `/api`.** Todo lo demás son rutas del frontend (SPA).

### 4.1 Paginación y orden

Los listados aceptan:

```
?page=1&page_size=50&q=texto&sort=campo&order=asc|desc
```

Respuesta:

```json
{ "items": [ ... ], "total": 128, "page": 1, "page_size": 50 }
```

`page_size` máximo **100**. `q` busca en los campos de texto indicados en cada endpoint.

### 4.2 Convención de nombres (importante)

El frontend habla **camelCase**. Dos opciones válidas — elegir una y ser consistente:

- **(A) Recomendada:** la API devuelve **camelCase** (serializador Pydantic con `alias_generator=to_camel`
  y `populate_by_name=True`). Menos cambios en el frontend.
- **(B)** La API devuelve snake_case y se adapta el frontend.

Este documento asume **(A)**. Las claves JSON que verás más abajo ya están en camelCase.

**Excepción:** `createdAt` de messages y clients se devuelve en **milisegundos epoch (int)**
porque así lo consume la UI (`relTime()`, `timeAgo()`). Todas las demás fechas: ISO 8601.

### 4.3 IDs

El frontend genera IDs con formato propio. Para que los datos migrados y los nuevos sean
compatibles, el backend los genera igual:

| Recurso | Formato | Ejemplo |
|---|---|---|
| Proyecto | `p-` + correlativo de 3 dígitos | `p-010` |
| Cliente | `c-` + correlativo | `c-008` |
| Colaborador | `t-` + slug corto | `t-marta` |
| Mensaje | `m-` + timestamp + sufijo aleatorio | `m-1765432100000-x9k2` |
| Ticket de mensaje | `#BC-REQ-` + 4 dígitos **aleatorios no repetidos** | `#BC-REQ-4819` |

Usar secuencia/serial para los correlativos, no `random` (evita colisiones).
El ticket **debe ser único** (constraint) y reintentar si choca.

---

## 5. Autenticación y autorización

### 5.1 Endpoints

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| `POST` | `/api/auth/login` | pública | Devuelve token |
| `POST` | `/api/auth/logout` | token | Invalida (si se usan tokens con estado) |
| `GET` | `/api/auth/me` | token | Perfil + preferencias del usuario logueado |
| `POST` | `/api/auth/password` | token | Cambia la contraseña |

**`POST /api/auth/login`**

```jsonc
// request
{ "email": "admin@bluecodes.dev", "password": "bluecodes2026" }

// 200
{ "accessToken": "eyJ…", "tokenType": "bearer",
  "user": { "id": 1, "email": "admin@bluecodes.dev", "name": "Elena Vargas", "role": "admin" } }

// 401
{ "detail": "Credenciales incorrectas. Revisa el correo o la contraseña." }
```

Errores exactos que debe devolver (los muestra el formulario tal cual):

| Caso | HTTP | `detail` |
|---|---|---|
| Campos vacíos | 400 | `Completa el correo y la contraseña.` |
| Email con formato inválido | 400 | `Ese correo no tiene un formato válido.` |
| Credenciales malas | 401 | `Credenciales incorrectas. Revisa el correo o la contraseña.` |

**`POST /api/auth/password`** (validaciones de `src/admin/auth.ts:changePassword`):

```jsonc
// request
{ "current": "…", "next": "…", "confirm": "…" }
// 200 → { "ok": true }
// 400 → { "detail": "La contraseña actual no coincide." }
```

Reglas y mensajes, en este orden:

1. `current` distinta de la guardada → `La contraseña actual no coincide.`
2. `len(next) < 8` → `La nueva contraseña necesita al menos 8 caracteres.`
3. sin letra **o** sin número → `Combina al menos una letra y un número.`
4. `next != confirm` → `La confirmación no coincide con la nueva contraseña.`
5. `next == current` → `La nueva contraseña es igual a la actual.`

### 5.2 Protección de rutas

Todas las rutas de `/api` **salvo** `/api/auth/login` y las de **lectura pública de la landing**
(§7) requieren `Authorization: Bearer <token>`.

Si el token es inválido/expirado → `401 {"detail": "Sesión caducada. Vuelve a iniciar sesión."}`.

### 5.3 Roles

- `admin`: todo.
- `editor`: lectura de todo; escritura en proyectos, clientes, mensajes y landing;
  **no** puede tocar usuarios, contraseña ni `admin_profiles` de otros.

(De momento solo hay un usuario; el campo ya está preparado.)

### 5.4 Tokens

- JWT firmado con `SECRET_KEY`, `exp` a **30 días** (coincide con la sesión actual en `sessionStorage`).
- El frontend lo guardará en `localStorage` bajo `bc-access-token` (o cookie `httpOnly` si prefieres:
  **decidirlo antes de implementar** — ver §13.1).
- `POST /api/auth/logout`: si usas blacklist en Redis/DB, invalida; si no, devolver 200 y que el
  cliente borre su token (aceptable con expiración de 30 días).

---

## 6. Endpoints de recursos

### 6.1 Proyectos — `/api/projects`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/projects` | Listado. `q` busca en `name`, `client`, `category`. Filtro `status` |
| `GET` | `/api/projects/{id}` | Uno |
| `POST` | `/api/projects` | Alta |
| `PUT` | `/api/projects/{id}` | Reemplazo completo |
| `PATCH` | `/api/projects/{id}` | Cambios parciales (p. ej. solo `progress`) |
| `DELETE` | `/api/projects/{id}` | Baja |
| `GET` | `/api/projects/options` | Lista única de `client` para el `datalist` del formulario |

**Schema de entrada** (obligatorios: `name`, `client`, `category`):

```jsonc
{
  "name": "Aura Capital Ledger",       // 1..120
  "client": "Nova Bank Corp",          // 1..120
  "category": "Fintech",               // 1..60, valor libre (catálogo en §11.2)
  "summary": "Plataforma de analítica…",   // máx 600
  "image": "/media/projects/aura.svg", // máx 300
  "demoUrl": "https://demo.bluecodes.dev/aura-ledger",  // debe ser http(s) o vacío
  "tech": ["Next.js 15", "Go"],        // máx 12 items, cada uno máx 40
  "status": "en-curso",
  "progress": 72,                      // 0..100
  "budget": 84000,                     // >= 0, entero USD
  "due": "2026-12-18",                 // YYYY-MM-DD | null
  "lead": "Alejandro M."               // máx 80
}
```

**Validaciones con mensajes en español** (mostrados en el formulario):

| Campo | Regla | Mensaje |
|---|---|---|
| `name` | requerido, ≥ 3 | `El nombre del proyecto es obligatorio (mínimo 3 caracteres).` |
| `client` | requerido | `Indica el cliente o empresa.` |
| `category` | requerido | `Selecciona un sector.` |
| `progress` | 0–100 | `El avance debe estar entre 0 y 100.` |
| `budget` | ≥ 0 | `El presupuesto no puede ser negativo.` |
| `demoUrl` | vacío o `http(s)://…` | `La URL del demo debe empezar por http:// o https://` |
| `due` | fecha válida | `La fecha de entrega no es válida.` |

Respuesta `201` con el proyecto creado.

### 6.2 Clientes — `/api/clients`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/clients` | Listado. `q` en `name`, `company`, `email`. Filtro `status` |
| `GET` | `/api/clients/{id}` | Una ficha |
| `POST` | `/api/clients` | Alta |
| `PUT` | `/api/clients/{id}` | Edición |
| `PATCH` | `/api/clients/{id}/status` | Cambio rápido de etapa (desde el pipeline) |
| `DELETE` | `/api/clients/{id}` | Baja |

```jsonc
{
  "name": "Carlos Mendoza",            // requerido, 1..120
  "company": "Norte Capital",          // requerido, 1..120
  "email": "c.mendoza@nortecapital.mx",// opcional; si viene, formato válido
  "phone": "+52 55 4123 8890",         // opcional, máx 40
  "sector": "Banca & Fintech",         // máx 80
  "website": "nortecapital.mx",        // máx 120 (sin protocolo aceptado)
  "status": "presupuesto",
  "source": "formulario",
  "budget": 45000,                     // >= 0
  "notes": "Migración event-driven…",  // texto libre, máx 4000
  "ticket": "#BC-REQ-4819"             // opcional, máx 20
}
```

`PATCH /api/clients/{id}/status` → `{"status": "aprobado"}`.
Respuesta: la ficha actualizada. El frontend muestra el toast
`«Norte Capital» → Presupuesto aprobado.` con sus propias etiquetas, así que el backend
**no** necesita devolver etiquetas legibles.

`createdAt` se devuelve en **ms epoch**.

### 6.3 Mensajes — `/api/messages`

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| `POST` | `/api/messages` | **pública** | Recibe el formulario de contacto de la landing |
| `GET` | `/api/messages` | token | Bandeja. `q` en `name`, `email`, `company`, `ticket`, `message`. Filtro `unread=true` |
| `GET` | `/api/messages/{id}` | token | Detalle |
| `PATCH` | `/api/messages/{id}` | token | `{"read": true}` |
| `POST` | `/api/messages/read-all` | token | Marca todo como leído |
| `DELETE` | `/api/messages/{id}` | token | Elimina |
| `GET` | `/api/messages/unread-count` | token | `{"count": 4}` (campana de notificaciones) |

**`POST /api/messages`** — payload del formulario (`src/components/Contact.tsx`):

```jsonc
{
  "name": "Carlos Mendoza",        // requerido, 1..120
  "email": "c@x.com",              // requerido, formato válido
  "company": "Norte Capital",      // opcional, máx 120
  "budget": "35000+",              // enum: '8500-15000' | '18000-40000' | '35000+'
  "projectType": "cloud",          // enum: 'saas' | 'cloud' | 'mobile' | 'security'
  "message": "Necesitamos migrar…",// requerido, 10..3000
  "nda": true
}
// 201 → { "id": "m-…", "ticket": "#BC-REQ-4819", "createdAt": 1765432100000, "read": false }
```

Validaciones:

| Campo | Regla | Mensaje |
|---|---|---|
| `name` | requerido | `Tu nombre es obligatorio.` |
| `email` | requerido + formato | `Necesitamos un correo válido para responderte.` |
| `message` | ≥ 10 caracteres | `Cuéntanos algo más sobre el proyecto (mínimo 10 caracteres).` |
| `budget` | enum | `Selecciona un rango de presupuesto.` |
| `projectType` | enum | `Selecciona el tipo de proyecto.` |

**Protección antispam obligatoria** (§9.2): rate limit + honeypot.

Al recibir un mensaje nuevo: si `SMTP_URL` está configurado, enviar email de aviso al admin
con asunto `[Blue Codes] Nuevo mensaje {ticket} — {company}`. Si no, solo guardarlo.

### 6.4 Colaboradores — `/api/collaborators`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/collaborators` | Listado. `q` en `name`, `role`. Filtro `status`, `featured` |
| `GET` | `/api/collaborators/public` | **Pública**: solo `status != 'baja'`, ordenado por `sort_order` |
| `POST` | `/api/collaborators` | Alta |
| `PUT` | `/api/collaborators/{id}` | Edición |
| `PATCH` | `/api/collaborators/{id}/status` | `{"status": "colaboracion"}` |
| `PATCH` | `/api/collaborators/{id}/order` | `{"delta": -1}` — subir/bajar en el orden |
| `DELETE` | `/api/collaborators/{id}` | Baja |

```jsonc
{
  "name": "Alejandro Morales",     // requerido
  "role": "Chief Software Architect",
  "badge": "Co-Founder & Architect",
  "quote": "«La elegancia del software…»",   // máx 400
  "tags": ["Arquitectura Distribuida"],      // máx 6, cada uno máx 40
  "photo": "/images/team-alejandro.svg",
  "email": "alejandro@bluecodes.dev",        // vacío o formato válido
  "linkedin": "https://www.linkedin.com/in/bluecodes", // vacío o http(s)
  "joinedAt": "2016-03",           // string YYYY-MM (validar con regex ^\d{4}-\d{2}$)
  "status": "activo",
  "featured": true,                // ¿aparece en la sección Equipo de la landing?
  "notes": "Firma técnica…"        // interno; NO se devuelve en /public
}
```

`GET /api/collaborators/public` **no debe** devolver `notes`.

### 6.5 Empresas — `/api/companies`

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/companies` | Listado (la sección «Clientes» de la landing) |
| `POST` | `/api/companies` | Alta |
| `PUT` | `/api/companies/{name}` | Edición (la clave primaria es `name`) |
| `DELETE` | `/api/companies/{name}` | Baja |

```jsonc
{ "name": "Nova Bank Corp", "logo": "/images/logos/nova-bank.svg",
  "sector": "Banca & Fintech", "domain": "novabank.com", "since": 2023 }
```

`name` requerido y único (1..120). `since`: 1990..2100.

---

## 7. Endpoints públicos de la landing

Estos los consume la landing **sin sesión**:

| Método | Ruta | Devuelve |
|---|---|---|
| `GET` | `/api/site` | Ajustes completos de la landing (§7.1) |
| `GET` | `/api/site/sections` | Solo `sections` (nav y visibilidad) |
| `GET` | `/api/projects/public` | Proyectos con `status = 'completado'` **o** los marcados para la galería |
| `GET` | `/api/clients/public` | Empresas para la sección «Clientes» (logos) |
| `GET` | `/api/collaborators/public` | Equipo destacado |
| `POST` | `/api/messages` | Formulario de contacto (§6.3) |
| `POST` | `/api/newsletter` | Suscripción «Radar Tecnológico» |
| `POST` | `/api/lang` | Persistir idioma (§8.4) |
| `GET` | `/api/health` | `{"status":"ok","version":"1.0.0"}` |

### 7.1 `GET /api/site`

Devuelve el objeto `SiteSettings` completo. **Estructura exacta** (es la que consume
`src/store/site.ts`; los ids y valores por defecto están en `DEFAULT_SETTINGS`):

```jsonc
{
  "brand": { "main": "BLUE", "accent": "CODES." },
  "tagline": "Estudio de ingeniería de software premium…",
  "copyright": "© 2026 Blue Codes Engineering Studio. Todos los derechos reservados.",
  "navCta": { "label": "Iniciar Proyecto", "href": "#contacto" },

  "hero": {
    "words": ["INNOVA", "DISEÑA", "AUTOMATIZA", "DESPLIEGA"],  // 1..8 items, máx 24 c/u
    "line2": "CONSTRUYE.",
    "line3": "ESCALA.",
    "subtitle": "…", "note": "…",
    "ctaPrimary": { "label": "Agendar Reunión Técnica", "href": "#contacto" },
    "ctaSecondary": { "label": "Ver Casos de Éxito", "href": "#galeria" },
    "speed": 120,     // ms por carácter, 20..500
    "pause": 2200     // ms de pausa, 200..10000
  },

  "heroImages": [ { "id": "aura-ledger", "src": "/images/aura-ledger.svg",
                    "alt": "Aura Capital Ledger", "enabled": true } ],   // 0..12

  "sections": [ { "id": "inicio", "label": "Inicio", "anchor": "#inicio",
                  "visible": true, "inNav": true } ],                     // exactamente 11

  "socials": [ { "id": "github", "label": "GitHub", "href": "https://github.com/bluecodes",
                 "path": "M12 .297c-6.63…", "enabled": true } ],          // path = SVG path

  "newsletter": { "enabled": true, "title": "Radar Tecnológico",
                  "text": "…", "button": "Unirme al radar" },

  "services": { "eyebrow": "Capacidades Técnicas", "title": "…", "intro": "…",
                "items": [ { "id": "sv-cloud", "icon": "cloud", "title": "…", "text": "…",
                             "tags": ["Kubernetes"], "enabled": true } ] },   // 0..12

  "methodology": { "eyebrow": "Nuestra Metodología", "title": "…", "intro": "…",
                   "phases": [ { "id": "ph-01", "num": "01", "title": "…", "text": "…",
                                 "deliverable": "Blueprint Arquitectónico",
                                 "enabled": true } ] },                     // 0..8

  "pricing": { "eyebrow": "Modelos de Inversión & Tarifas Aprox.", "title": "…", "intro": "…",
               "disclaimerTitle": "Nota de Transparencia Técnica:", "disclaimerText": "…",
               "plans": [ { "id": "pl-mvp", "duration": "4 – 6 Semanas", "title": "MVP Ágil…",
                            "desc": "…", "minUsd": 8500, "maxUsd": 15000,   // maxUsd puede ser null
                            "note": "Por proyecto cerrado", "features": ["…"],
                            "cta": "Calcular Alcance",
                            "featured": false, "enabled": true } ] },       // 1..6, exactamente 1 featured

  "whatsapp": { "enabled": true, "number": "5491155550000",
                "message": "Hola Blue Codes 👋 …", "label": " WhatsApp",
                "position": "derecha" }        // 'izquierda' | 'derecha'
}
```

**Reglas de negocio importantes:**

1. Si la tabla `site_settings` está vacía, el backend debe devolver **`DEFAULT_SETTINGS`**
   (sembrarlo en §11.3). Nunca un objeto parcial: el frontend hace `merge()` con sus defaults,
   pero es más limpio devolver siempre completo.
2. `sections` debe tener **siempre los 11 ids** (`inicio, clientes, servicios, cobertura, galeria,
   casos, proceso, tarifas, equipo, faq, contacto`) aunque se oculten. El frontend los usa como anclas.
3. `socials[].path` es el **path data de SVG** (se inyecta en `<path d="…">`). Se valida que no
   contenga `<`, `>` ni `javascript:`.
4. Textos editados desde el panel **no se traducen** (§8.3): el backend los guarda tal cual.
5. `whatsapp.number`: solo dígitos, 8..15. Si `enabled=false`, el frontend no muestra el botón.

**`PUT /api/site`** (token): recibe el objeto completo o un parche. Se valida con el mismo
Pydantic model y se persiste en `payload`. Respuesta: el objeto guardado.
**`POST /api/site/reset`** (token): restaura `DEFAULT_SETTINGS`.

### 7.2 `POST /api/newsletter`

```jsonc
{ "email": "alguien@x.com" }
// 201 → { "ok": true }
// 409 si ya estaba → { "detail": "Este correo ya está suscrito." }
// 400 si inválido → { "detail": "Ese correo no tiene un formato válido." }
```

Tabla auxiliar:

```sql
CREATE TABLE newsletter_subscribers (
  email      CITEXT PRIMARY KEY,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 8. Idiomas (i18n)

### 8.1 Ámbitos

| Ámbito | Clave | Idiomas | Quién lo cambia |
|---|---|---|---|
| Landing + páginas legales | `bc-lang` | `es`, `en`, `pt` | Visitante (selector nav + footer) |
| Panel de administración | `admin_profiles.language` | `es`, `en` | Admin (Ajustes → Preferencias) |

**Son independientes**: cambiar el idioma de la landing no cambia el del panel ni viceversa.

### 8.2 Contenido de la API en dos capas

- **Textos de la UI del panel** (títulos, botones, mensajes de error): los lleva el frontend en
  `src/i18n/es.ts`, `en.ts`, `pt.ts`. **El backend NO los traduce.**
- **Contenido editable** (servicios, fases, tarifas, textos de la landing, notas de cliente):
  los guarda y devuelve **tal cual los escribe el admin**, en el idioma en que los escriba.
  **Regla explícita: NO traducir automáticamente.**

### 8.3 Páginas legales

`/privacidad`, `/terminos`, `/seguridad` tienen contenido traducido en el frontend
(`src/i18n/legal.ts`). **No se migran al backend** por ahora: son estáticas.
Si en el futuro se hacen editables, entonces sí: tabla `legal_docs (id, lang, payload)` con
los tres idiomas y el mismo criterio de §8.2.

### 8.4 Persistencia del idioma de la landing

`POST /api/lang` (pública):

```jsonc
{ "lang": "pt" }     // 'es' | 'en' | 'pt'
// 200 → { "ok": true }
```

Guardar por visitante. Opciones:
- **(a)** Cookie de sesión anónima (`bc_lang`, 1 año) — **recomendada**, no necesita tabla.
- **(b)** Tabla `visitor_prefs (fingerprint, lang, updated_at)`.

`GET /api/lang` devuelve `{"lang": "es"}` (fallback `es` si no hay valor).

---

## 9. Seguridad

### 9.1 Requisitos obligatorios

1. **HTTPS** en producción (termina en el proxy: Cloudflare/nginx).
2. **CORS**: lista blanca explícita (`CORS_ORIGINS`), `allow_credentials=True` solo si usas cookies.
   Nunca `*` con credenciales.
3. **Contraseñas**: bcrypt (≥12 rondas). Nunca en texto plano ni con hash débil.
4. **JWT**: `HS256` con `SECRET_KEY` de ≥ 32 bytes aleatorios. `exp` obligatorio.
5. **SQL**: solo consultas parametrizadas (SQLAlchemy). Prohibido `text()` con f-strings.
6. **Límite de tamaño** en cualquier cuerpo: **1 MB** en JSON, **5 MB** en subida de archivo.
7. **Headers de seguridad** (vía middleware): `X-Content-Type-Options: nosniff`,
   `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`.
8. **No exponer** `password_hash` ni `notes` internas en respuestas públicas.
9. **Validar** todo lo que entra con Pydantic (`strict` en enums; no aceptar valores desconocidos).

### 9.2 Antispam del formulario público

Obligatorio en `POST /api/messages`:

1. **Rate limit**: máximo **5 envíos por IP cada 10 minutos**. Superado →
   `429 {"detail": "Demasiados mensajes desde tu red. Inténtalo en unos minutos."}`
   (implementar con `slowapi` o contador en caché/DB).
2. **Honeypot**: campo oculto `website` en el formulario. Si viene relleno → **200 falso**
   (devolver el mismo éxito para que el spammer no detecte el filtro) y **no guardar**.
3. **Duración mínima**: si envías el campo `startedAt` (marca de tiempo del render del formulario)
   y llega en < 3 segundos → descartar en silencio.
4. **Sanitizar** `message`: quitar HTML (permitir solo texto plano). No hace falta Markdown.

### 9.3 Archivos subidos (`/api/media`)

| Método | Ruta | Auth | Descripción |
|---|---|---|---|
| `POST` | `/api/media` | token | Sube un archivo, devuelve la URL pública |

- Acepta **`.svg`, `.png`, `.jpg`, `.jpeg`, `.webp`**. Nada de `.html`, `.js`, `.pdf`.
- **SVG: obligatorio sanear** antes de guardar (quitar `<script>`, `on*=` y `javascript:`
  en atributos). Usar `nh3` o `bleach`. Si no se puede sanear → `400`.
- Nombre generado por el backend: `{tipo}-{uuid8}.{ext}`. **Nunca** el nombre del cliente.
- Guardar en `MEDIA_DIR` (o bucket S3/R2 compatible) y devolver
  `{"url": "/media/projects/aura-a1b2c3d4.svg", "name": "aura-a1b2c3d4.svg", "size": 18234}`.
- Tipos de destino: `?kind=project|avatar|logo|hero` (solo para organizar carpetas).

---

## 10. Dashboard — endpoint agregado

El panel de Resumen hoy calcula todo en el cliente. Para no mandar tablas enteras, exponer:

**`GET /api/dashboard`** (token) → `200`:

```jsonc
{
  "projects": { "total": 9, "inProgress": 4, "completed": 2,
                "revenue": 565000, "avgBudget": 62778,
                "deliveriesIn30Days": 2,
                "byStatus": [ { "status": "en-curso", "count": 4, "amount": 282000 } ] },
  "upcoming": [ { "id": "p-001", "name": "Aura Capital Ledger", "client": "Nova Bank Corp",
                  "due": "2026-12-18", "daysLeft": 5 } ],          // máx 10, ordenado por due asc
  "inFlight": [ { "id": "p-005", "name": "Kubernetes Mesh", "client": "HyperCloud AI",
                  "lead": "Alejandro M.", "progress": 88,
                  "due": "2026-12-11", "daysLeft": -2, "status": "en-curso" } ],  // máx 6
  "messages": { "unread": 4, "total": 5,
                "recent": [ { "id": "m-…", "name": "Raúl Conversión", "company": "Delta Fintech",
                              "message": "…", "read": false, "createdAt": 1765432100000 } ] }, // máx 5
  "clients":  { "total": 7,
                "pipeline": [ { "status": "posible", "count": 1, "share": 14.3 } ],  // 6 etapas, share 0..100
                "pending": [ { "id": "c-001", "company": "Norte Capital", "name": "Carlos Mendoza",
                               "status": "presupuesto", "waitingDays": 0 } ] },      // posible+presupuesto
  "series": { "months": [1,0,2,1,1,0], "amounts": [84000,0,…],
              "weeks": [1,0,2,1,0,0], "days": [0,1,0,0,2,1,0], "status": [1,4,1,1,2] },
  "generatedAt": "2026-12-13T12:00:00Z"
}
```

Definiciones exactas (coinciden con `src/admin/pages/Resumen.tsx`):

- `revenue` = suma de `budget` de **todos** los proyectos.
- `deliveriesIn30Days` = proyectos no completados con `0 <= due - hoy <= 30`.
- `upcoming` = no completados y `due >= hoy`, ordenados por `due` asc, máx 10.
- `inFlight` = no completados, ordenados por `due` asc, máx 6.
- `pending` = clientes en `posible` o `presupuesto`, ordenados por `created_at` asc.
- `waitingDays` = `floor((hoy - created_at) / 86400000)`, mínimo 0.
- `series.months` / `series.amounts` = próximos **6 meses** (incluido el actual), contando
  proyectos con `due` en ese mes y suma de su `budget`.
- `series.weeks` = próximas **6 semanas** (ventanas de 7 días desde hoy), proyectos no completados.
- `series.days` = últimos **7 días** (buckets diarios, el más reciente al final), mensajes recibidos.
- `series.status` = conteo por cada uno de los 5 estados, en orden
  `planificacion, en-curso, en-pausa, bloqueado, completado`.
- `daysLeft` = `ceil((due 00:00 UTC - ahora) / 86400000)`.

**Cache**: 60 segundos (o invalidar al mutar proyectos/mensajes/clientes).
Un `Cache-Control: private, max-age=30` es aceptable.

---

## 11. Seed / datos iniciales

El backend debe arrancar **idéntico** a la demo actual. Ejecutar `python -m app.seed`
(al menos una vez, o como parte del arranque si `SEED_ON_STARTUP=true`).

### 11.1 Usuarios

| email | password | name | role |
|---|---|---|---|
| `admin@bluecodes.dev` | `bluecodes2026` | Elena Vargas | admin |

### 11.2 Proyectos (9) — copia literal de `src/admin/projects.ts`

| id | name | client | category | status | progress | budget | due | lead |
|---|---|---|---|---|---|---|---|---|
| p-001 | Aura Capital Ledger | Nova Bank Corp | Fintech | en-curso | 72 | 84000 | 2026-12-18 | Alejandro M. |
| p-002 | Vitalis BioSync | Vitalis Health | HealthTech | en-curso | 45 | 62000 | 2027-01-30 | Sofía R. |
| p-003 | Aura Soundworks | Aura Commerce | Audio & Media | en-pausa | 30 | 28000 | 2027-03-12 | Camila T. |
| p-004 | ShieldCore Zero-Trust | Defense Core | Security | bloqueado | 58 | 120000 | 2026-12-24 | David H. |
| p-005 | Kubernetes Mesh | HyperCloud AI | Cloud & DevOps | en-curso | 88 | 95000 | 2026-12-11 | Alejandro M. |
| p-006 | Squads DevOps Suite | Kinetic SaaS | Cloud & DevOps | completado | 100 | 47000 | 2026-11-06 | Sofía R. |
| p-007 | Orbit Billing Engine | Kinetic SaaS | SaaS | planificacion | 8 | 36000 | 2027-04-02 | Camila T. |
| p-008 | Nova Onboarding 360 | Nova Bank Corp | Fintech | completado | 100 | 52000 | 2026-09-19 | David H. |
| p-009 | Pulse Analytics API | Vitalis Health | Data & Analytics | en-curso | 21 | 41000 | 2027-02-27 | Sofía R. |

Cada uno lleva `summary`, `image` (`/images/….svg`), `demoUrl` y `tech[]` **tal como están
en el archivo fuente** — copiar de ahí, no de este documento (este es un resumen).

### 11.3 Resto de seeds

- **7 clientes** (`c-001`…`c-007`) y **4 colaboradores** (`t-alex`, `t-sofia`, `t-david`, `t-camila`):
  copia literal de `src/admin/clients.ts` y `src/store/team.ts`.
- **3 mensajes demo** (`m-seed-1..3`, `is_demo=true`, tickets `#BC-REQ-4819/4802/4776`)
  de `src/store/inbox.ts`. Nota: `createdAt` relativo a "ahora" → usar `now - 42min`,
  `now - 26h`, `now - 72h`.
- **6 empresas** de `src/admin/companies.ts`.
- **`site_settings.payload`** = `DEFAULT_SETTINGS` de `src/store/site.ts` (objeto completo).
- **`admin_profiles`** con los valores de `DEFAULT_PROFILE` (`language: es`,
  `timezone: America/Argentina/Buenos_Aires`, `density: comoda`, `demoHints: true`,
  `notif_new_message/delivery_alert/follow_up: true`, `notif_weekly_summary: false`).

### 11.4 Catálogos del editor

`CATALOG_SERVICES` (8), `CATALOG_PHASES` (6), `CATALOG_PLANS` (4) de `src/store/site.ts`
**no son datos de BD**: son opciones fijas que ofrece el editor. Se quedan en el frontend.
No hace falta tabularlas.

---

## 12. Migración desde el frontend

Fase posterior a tener la API funcionando. Objetivo: **no perder los datos** que el usuario
ya haya creado en su navegador.

### 12.1 Endpoint de importación

**`POST /api/migrate`** (token, admin). Acepta **un solo archivo JSON** con esta forma:

```jsonc
{
  "source": "localStorage",
  "exportedAt": "2026-12-13T10:00:00Z",
  "inbox":      [ /* valor de bc-inbox      → messages      */ ],
  "team":       [ /* valor de bc-team       → collaborators */ ],
  "site":       { /* valor de bc-site       → site_settings.payload */ },
  "profile":    { /* valor de bc-admin-profile → admin_profiles */ },
  "projects":   [ /* de ProjectsProvider    → projects      */ ],
  "clients":    [ /* de ProjectsProvider    → clients       */ ],
  "lang":       "es"                        /* bc-lang       → cookie */
}
```

Todos los campos son **opcionales**: si no está, ese recurso no se toca.

**Comportamiento:**

- **Estrategia por recurso:** `upsert` por `id`. Si el `id` ya existe → se actualiza;
  si no → se inserta. **Nunca** borrar lo que no viene en el archivo.
- Validar todo con los mismos Pydantic schemas de la API. Si algo falla → `422` con
  `{"detail": "inbox[2].email: correo no válido"}` (índice + campo).
- **Transacción única**: o se importa todo, o no se importa nada.
- Respuesta `200`:

```jsonc
{ "inserted": { "projects": 3, "clients": 2, "messages": 5, "collaborators": 0 },
  "updated":  { "site": 1, "profile": 1 },
  "skipped":  [ { "resource": "projects", "id": "p-001", "reason": "id duplicado idéntico" } ] }
```

### 12.2 Botón en el panel (para que el frontend lo implemente)

En **Ajustes → Datos**, junto a «Restablecer»:

- **Exportar**: el frontend genera el JSON anterior desde sus stores y lo descarga como
  `bluecodes-backup-YYYY-MM-DD.json`.
- **Importar**: sube ese archivo a `POST /api/migrate`.

### 12.3 Limpieza

Tras la importación exitosa, el frontend puede (paso manual, avisar al usuario):
eliminar `bc-inbox`, `bc-team`, `bc-site`, `bc-admin-profile` de `localStorage`
para que deje de haber dos fuentes de verdad.

---

## 13. Decisiones abiertas (resolver ANTES de empezar)

| # | Pregunta | Opciones | Recomendación |
|---|---|---|---|
| 13.1 | **¿Dónde vive el token?** | (a) `localStorage` `bc-access-token` · (b) cookie `httpOnly` + `SameSite=Lax` | **(b)** si no hay riesgo de CSRF relevante (API JSON); **(a)** si quieres cero cookies. Cambia el CORS y el arranque del frontend. |
| 13.2 | **¿Medio de almacenamiento de imágenes?** | (a) disco local `MEDIA_DIR` servido por FastAPI/StaticFiles · (b) S3/R2 | **(a)** para empezar; el frontend ya sirve `/images/` desde `public/`. |
| 13.3 | **¿Quién sirve la SPA en producción?** | (a) FastAPI sirve `dist/` con `StaticFiles` + fallback a `index.html` · (b) hosting estático separado (Cloudflare Pages/Vercel) + API en otro origen | **(b)** ya está previsto; recordar el **SPA fallback** para `/privacidad`, `/terminos`, `/seguridad`, `/admin*`. |
| 13.4 | **¿Rate limiting con caché?** | Redis vs tabla en Postgres | Postgres basta (5 req/10 min/IP). Redis solo si ya existe. |
| 13.5 | **¿Email transaccional?** | Resend/SES/SMTP vs sin email | Definir `SMTP_URL` vacío = modo demo (ya contemplado). |

---

## 14. Criterios de aceptación

El backend se considera terminado cuando:

1. `pytest` en verde con cobertura de los endpoints de §5, §6.1–6.5, §7 y §10.
2. `GET /api/site` devuelve un objeto **completo** (todas las claves de §7.1) con la DB vacía.
3. El formulario de contacto crea un mensaje con `ticket` único y `is_read=false`,
   y `GET /api/messages/unread-count` lo refleja.
4. Rate limit y honeypot funcionan en `POST /api/messages` (test incluido).
5. Login + `GET /api/auth/me` + `POST /api/auth/password` con **todos** los mensajes de error de §5.1.
6. Ninguna respuesta pública incluye `password_hash` ni `notes` de colaboradores.
7. `python -m app.seed` reproduce **exactamente** los datos de §11 (verificar contando:
   9 proyectos, 7 clientes, 4 colaboradores, 3 mensajes, 6 empresas).
8. `POST /api/migrate` con un backup real importa sin pérdidas y es **idempotente**
   (ejecutarlo dos veces ⇒ mismos resultados).
9. `GET /api/dashboard` devuelve los agregados de §10 y coincide con lo que hoy calcula
   el frontend con los mismos datos.
10. CORS restringido a los orígenes de `.env`; sin `*`.
11. Documentación OpenAPI accesible en `/docs` (FastAPI lo genera) y **actualizada**.

---

## 15. Orden de trabajo sugerido

1. **Andamiaje**: estructura §2.2, `config.py`, `db.py`, Alembic con el DDL de §3.
2. **Auth** (§5) + tests.
3. **Recursos CRUD** (§6.1–6.5) + tests.
4. **Públicos de la landing** (§7) + seed (§11).
5. **Media** (§9.3) + antispam (§9.2).
6. **Dashboard** (§10).
7. **Migración** (§12).
8. **Endurecimiento** (§9.1), rate limit, headers, `/docs`.

---

## Anexo A — Mapa frontend ↔ backend

| Frontend (hoy `localStorage` / estado) | Endpoint |
|---|---|
| `src/store/inbox.ts` → `bc-inbox` | `GET/POST/PATCH/DELETE /api/messages` |
| `src/store/team.ts` → `bc-team` | `/api/collaborators` |
| `src/store/site.ts` → `bc-site` | `GET/PUT /api/site` |
| `src/admin/store.tsx` (memoria) | `/api/projects`, `/api/clients` |
| `src/admin/companies.ts` (fijo) | `/api/companies` |
| `src/admin/profile.ts` → `bc-admin-profile` | `GET/PATCH /api/auth/me` (perfil) |
| `src/admin/auth.ts` → sesión + contraseña | `/api/auth/*` |
| `src/admin/pages/Resumen.tsx` (cálculo cliente) | `GET /api/dashboard` |
| `src/i18n/index.ts` → `bc-lang` | `GET/POST /api/lang` |
| `src/components/Contact.tsx` (formulario) | `POST /api/messages` |

## Anexo B — Enums de referencia

```
project_status : planificacion | en-curso | en-pausa | bloqueado | completado
client_status  : posible | presupuesto | aprobado | activo | historial | descartado
client_source  : formulario | referido | linkedin | outbound | evento | otro
collaborator   : activo | colaboracion | baja
budget (msg)   : 8500-15000 | 18000-40000 | 35000+
projectType    : saas | cloud | mobile | security
lang           : es | en | pt          (landing)
lang (panel)   : es | en
density        : comoda | compacta
whatsapp pos   : izquierda | derecha
```
