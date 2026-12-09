# StockFlow Industrial

**Inventory & Business Management System**

StockFlow es una aplicación web full stack diseñada para digitalizar y centralizar la gestión de inventarios en almacenes, ferreterías, distribuidoras y empresas industriales. Permite controlar existencias, registrar movimientos de mercancía, consultar indicadores operativos y mantener la trazabilidad de las operaciones.

El proyecto busca reducir errores de registro, mejorar la disponibilidad de información y facilitar la toma de decisiones mediante una arquitectura modular y mantenible.

## Live Demo

[![Live Demo](https://img.shields.io/badge/Live_Demo-StockFlow-238636?style=for-the-badge&logo=github)](https://ezequezada.github.io/StockFlow/)

### Demo Credentials

- Email: `demo@stockflow.local`
- Password: `Demo1234!`

La demostración utiliza datos ficticios y almacenamiento local.

## Funcionalidades

- Dashboard con indicadores operativos y alertas de stock mínimo.
- Gestión de productos, categorías y proveedores.
- Registro de entradas, salidas y ajustes de inventario.
- Validación de existencias disponibles y códigos SKU únicos.
- Historial de movimientos y Kardex de productos.
- Reportes de inventario y exportación CSV compatible con Excel.
- Autenticación y control de acceso por roles.
- Modo de demostración con datos ficticios y persistencia local.

## Tecnologías

| Área | Tecnologías |
| --- | --- |
| Frontend | React, TypeScript, Vite |
| Interfaz | Tailwind CSS, CSS, Lucide React |
| Navegación | React Router |
| Gestión de estado | Zustand, TanStack Query |
| Backend | NestJS, TypeScript, REST API |
| Base de datos | PostgreSQL |
| ORM | Prisma |
| Autenticación | JWT, bcryptjs |
| Validación | Zod |
| Infraestructura | Docker Compose |
| CI/CD | Azure Pipelines (configuración inicial) |

## Arquitectura

StockFlow utiliza una arquitectura de monolito modular con separación entre la interfaz de usuario, la API REST y la persistencia de datos.

```text
React + TypeScript
        |
     REST API
        |
      NestJS
        |
      Prisma
        |
    PostgreSQL
```

En modo demostración, el frontend utiliza almacenamiento local del navegador en lugar de la API.

## Demostración

### Demo autónoma

Clona el repositorio o descarga su código fuente y abre `demo.html` en Chrome o Edge. Esta demo utiliza HTML, CSS y JavaScript y no requiere instalar dependencias ni configurar una base de datos.

Si el navegador restringe el almacenamiento local al abrir archivos directamente, ejecuta desde la raíz del proyecto (requiere Python):

```bash
python -m http.server 8080 --bind 127.0.0.1
```

Abre [http://127.0.0.1:8080/demo.html](http://127.0.0.1:8080/demo.html).

### Credenciales de demostración

| Rol | Correo | Contraseña |
| --- | --- | --- |
| Administrador | demo@stockflow.local | Demo1234! |
| Operador | operador@stockflow.local | Demo1234! |

Estas credenciales son ficticias y están destinadas exclusivamente al modo de demostración. La autenticación local no constituye un mecanismo de seguridad para producción.

### Flujo de uso

1. Inicia sesión y consulta el dashboard.
2. Registra o consulta un producto desde el catálogo.
3. Registra una entrada de mercancía y verifica el stock actualizado.
4. Registra una salida y consulta su historial.
5. Revisa el Kardex y exporta un reporte CSV.

## Instalación local

### Requisitos

- Node.js 22 (22.12 o superior dentro de la rama 22) y npm.
- Git.
- PostgreSQL o Docker Desktop para ejecutar el backend.

### Clonar el repositorio

```bash
git clone https://github.com/EzeQuezada/StockFlow.git
cd StockFlow
```

### Ejecutar el frontend en modo demo

Desde la raíz del proyecto:

```bash
cd frontend
npm install
npm run dev
```

Abre [http://127.0.0.1:5173](http://127.0.0.1:5173) o la dirección indicada por Vite. Para este modo, no configures `VITE_API_URL`.

### Ejecutar la aplicación full stack

**1. Base de datos**

Desde la raíz del proyecto:

```bash
docker compose up -d postgres
```

También puedes utilizar una instalación local de PostgreSQL y configurar la conexión correspondiente.

**2. Backend**

En una terminal PowerShell, desde la raíz:

```powershell
cd backend
Copy-Item .env.example .env
npm install
```

Configura `DATABASE_URL`, `JWT_SECRET` (un secreto aleatorio propio), `DEMO_PASSWORD` y `FRONTEND_ORIGIN` en `backend/.env` antes de continuar.

```bash
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

API: `http://127.0.0.1:3000/api`.

**3. Frontend**

En otra terminal PowerShell, desde la raíz:

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Verifica que `VITE_API_URL` apunte a la API. Accede con `demo@stockflow.local` y la contraseña que configuraste en `DEMO_PASSWORD` durante la siembra inicial.

Utiliza una base de datos de desarrollo y no publiques archivos `.env` ni secretos reales.

## Compilación y pruebas

Desde `frontend/`:

```bash
npm run build
npm run preview
```

Pruebas de lógica de negocio, desde la raíz (requieren las dependencias del frontend):

```bash
node tests/verify.cjs
```

La compilación completa y las pruebas de integración se encuentran pendientes de validación.

## Estructura del proyecto

```text
StockFlow/
├── frontend/              # Aplicación React
├── backend/               # API NestJS y Prisma
├── docs/                  # Documentación técnica
├── tests/                 # Pruebas de lógica de negocio
├── demo.html              # Demostración autónoma
├── compose.yaml           # Base de datos de desarrollo
├── azure-pipelines.yml    # Configuración inicial de CI/CD
└── README.md
```

## Estado del proyecto

MVP v0.1 en desarrollo. Los datos de ejemplo son ficticios. El proyecto está orientado a la demostración y validación de funcionalidades; todavía no está preparado para producción.

## Autor

**Ezequiel Quezada** · Desarrollo de Software

[Perfil de GitHub](https://github.com/EzeQuezada)
