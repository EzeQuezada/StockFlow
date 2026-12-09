# StockFlow Industrial | MVP 0.1

Prototipo personal de inventario industrial para entrevista técnica. Todos los datos incluidos son ficticios. No es un sistema autorizado ni implementado en Contec Solutions.

## Opción A — Demostración inmediata

1. Extrae el ZIP completo (o descarga el archivo `demo.html` por separado).
2. Abre `demo.html` con Chrome o Edge. No requiere npm, Node, internet ni PostgreSQL. Si el navegador impide el almacenamiento local bajo `file://`, utiliza la opción de servidor estático abajo.
3. Inicia sesión con `demo@stockflow.local` / `Demo1234!` (Administrador) o `operador@stockflow.local` / `Demo1234!` (Operador). Son credenciales ficticias.
4. En Administración > Restablecer demo, puedes limpiar las modificaciones locales antes de presentar.

Esta versión autónoma es HTML/CSS/JavaScript; reutiliza las reglas y servicio de datos locales TypeScript transpilados. No es la aplicación React compilada, no se conecta al backend y no representa seguridad real. Guarda datos ficticios en el almacenamiento local de ese navegador; su disponibilidad depende del navegador. Usa únicamente información de prueba.

Si abrir el archivo directamente no funciona y tienes Python instalado, desde la raíz del proyecto ejecuta `python -m http.server 8080 --bind 127.0.0.1` y abre `http://127.0.0.1:8080/demo.html`.

## Opción B — Aplicación React con datos locales (preferible para enseñar código)

Requisito: Node.js 22 LTS (22.12+ recomendado), npm y acceso al registro npm.

En PowerShell, desde la raíz del proyecto:

```powershell
cd frontend
npm install
npm run dev
```

Abre http://127.0.0.1:5173 (o el puerto que muestre Vite). No copies `.env.example` para este modo. El servicio usa `localStorage` si no existe `VITE_API_URL`. Las credenciales de la demo son las de la opción A. Los datos de ambas demos pueden quedar separados por origen del navegador.

Para compilar: `npm run build` dentro de `frontend`. Para ejecutar las pruebas de lógica desde la raíz: `node tests/verify.cjs` (requiere haber instalado las dependencias del frontend).

## Opción C — Aplicación full stack con PostgreSQL

Requisitos: Node.js, npm y PostgreSQL 16 local o Docker Desktop. Necesita dos terminales (más Docker si corresponde).

### 1. Base de datos

Desde la raíz:

```powershell
docker compose up -d postgres
```

Alternativa: crear una base `stockflow` en tu PostgreSQL existente y adaptar `DATABASE_URL` a sus credenciales. El contenedor usa el puerto 5432; si ya tienes ese puerto ocupado, cambia el puerto publicado o utiliza tu instalación existente. No conectes este prototipo a una base de datos real de empresa.

### 2. Backend (terminal 1)

```powershell
cd backend
Copy-Item .env.example .env
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

Abre `backend/.env` en VS Code y sustituye `JWT_SECRET` por el valor aleatorio generado. Confirma `DATABASE_URL` y `DEMO_PASSWORD`. Si utilizas Docker con la configuración entregada, la URL ya coincide.

```powershell
npm install
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

La API escuchará en `http://127.0.0.1:3000/api`. No tiene una página HTML raíz. `db push` está reservado a esta base de desarrollo; no se proporcionan migraciones versionadas.

### 3. Frontend (terminal 2, desde la raíz)

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Abre `http://127.0.0.1:5173`. Entra con `demo@stockflow.local` y la contraseña configurada en `DEMO_PASSWORD` durante la primera siembra. Si la API no está disponible, muestra error: nunca cambia silenciosamente a modo demo. Si ya existía un usuario, el seed no reemplaza su contraseña. Para volver al modo demo, elimina `frontend/.env` (o comenta `VITE_API_URL`) y reinicia Vite.

Si el puerto del frontend cambia, adapta `FRONTEND_ORIGIN` en el backend. La autenticación y las escrituras reales ocurren en PostgreSQL. Para esta versión, la API se enlaza a loopback.

## Flujo para demostrar en la entrevista

- Dashboard: 5 productos ficticios, 2 alertas de stock bajo.
- Productos: muestra cemento gris (185 sacos), filtro hidráulico (3 unidades) y su proveedor. Registra un producto nuevo con SKU único; stock inicial 0.
- Movimientos: registra entrada de 100 sacos de cemento (185 → 285). Luego salida de 25 (285 → 260) a Mantenimiento, con motivo y referencia. Intenta salida de 300: debe rechazarse sin modificar historial ni stock. Ajusta el conteo físico a 250: variación -10.
- Reportes > Kardex: filtra cemento y muestra antes, después, variación, referencia, destino y responsable. Exporta CSV compatible con Excel.
- Explica que conoces el flujo operativo y que construir o implementar un ERP requiere descubrir sus procesos reales antes de tomar decisiones.

## Archivos y arquitectura

```
StockFlow/
  frontend/            React, TypeScript, Vite, Tailwind, React Router,
                       Zustand, TanStack Query, Zod
  backend/             NestJS, Prisma 6, PostgreSQL, JWT, bcryptjs
  backend/prisma/      Modelo y datos iniciales
  docs/                Requerimientos y decisiones técnicas
  tests/               Pruebas de dominio y generador de demo autónoma
  demo.html            Demostración sin dependencias
  compose.yaml         PostgreSQL de desarrollo
  azure-pipelines.yml  CI propuesta, no ejecutada
```

## Estado de verificación y límites

- 25 archivos TypeScript revisados mediante transpilación, sin diagnósticos de sintaxis. No equivale a verificación completa de tipos.
- Pruebas puras de dominio y del servicio demo ejecutadas correctamente: entradas, salidas, ajustes, stock insuficiente, cantidades inválidas, SKU único, roles demo, stock inicial, cambio concurrente simulado, trazabilidad y reinicio.
- Instalación npm bloqueada por DNS del entorno de desarrollo del asistente; no se ejecutaron `npm install`, builds, Prisma generate, PostgreSQL ni pruebas de integración. No hay package-lock generado; en tu equipo, guarda los lockfiles y posteriormente cambia la CI a `npm ci`.
- El navegador de prueba del entorno bloqueó tanto la URL local como file:// por sus políticas; la demo HTML no fue validada visualmente ni con pruebas E2E. Verifica en tu propio Chrome/Edge antes de la entrevista.
- Pendientes de producción: migraciones versionadas, pruebas integrales, permisos finos, seguridad de sesión, limitación de intentos, backups, auditoría extendida, idempotencia, paginación, cantidades fraccionarias, valoración contable, múltiples almacenes y gestión completa de usuarios.
- El diseño conserva el sidebar original como inspiración; no se modificó el repositorio antiguo ni se creó un proyecto remoto. El stack de interfaz usa componentes propios, no la biblioteca shadcn/ui. La exportación es CSV, no XLSX nativo. Hay un proveedor principal por producto.

**Documentación de revisión:** `docs/FASE-1.md` y `docs/DECISIONES-TECNICAS.md`.
