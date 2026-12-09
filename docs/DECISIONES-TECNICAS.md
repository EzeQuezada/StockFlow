# Registro de decisiones técnicas (ADR) · Revisión por líder técnico

| Decisión | Motivo / ventaja | Consecuencia o riesgo |
|---|---|---|
| Monorepo frontend/backend | Un repositorio y dos aplicaciones separadas; simplifica revisión y CI | Las entregas comparten repositorio; coordinar contratos |
| React + TypeScript + Vite | Ecosistema conocido, componentes y tipado de DTO | Tipos no validan datos externos; requiere validación en ejecución |
| Tailwind 4 con plugin Vite + CSS propio | Configuración incluida y diseño inspirado en el sistema original | No se incorporó shadcn/ui: componentes propios y pruebas de accesibilidad pendientes |
| React Router | Rutas independientes para productos y movimientos | SPA necesita fallback a index.html al desplegar |
| Zustand | Sesión y usuario; poco código de estado global | Persistencia en localStorage: JWT expuesto a XSS; cambiar por estrategia de cookies seguras/CSRF y CSP antes de producción |
| TanStack Query | Caché e invalidación tras registrar operaciones; UI separada de persistencia | Snapshot completo no escala; paginación y endpoints específicos posteriormente |
| Zod + class-validator | Validación rápida en UI y validación autoritativa en API | Doble esquema: riesgo de divergencia; compartir contrato después |
| NestJS + Prisma + PostgreSQL | Módulos, inyección de dependencias, integridad relacional | Más configuración; db push solo para prototipo, crear migraciones versionadas antes de producción |
| Una entidad Movement | Kardex inmutable desde API; no duplicar lógica de entradas y salidas | Ajustes requieren especial atención; no hay corrección por borrado |
| Stock persistido + historial | Consultas rápidas; conciliación con kardex | Ambos deben actualizarse en transacción; requiere pruebas de integración |
| Transacción Serializable + stock esperado | Evita pérdida de actualizaciones y ajustes sobre conteos desactualizados; reintento P2034 | Conflictos se rechazan si el stock cambió; usuario debe revisar y reintentar. Sin idempotencia ante fallos de red todavía |
| Costos en centavos enteros | Evita errores habituales al almacenar dinero con punto flotante | Total calculado es referencial; límites de Number para agregados enormes. No contabilidad ni costeo FIFO |
| Dos modos de datos | Demo local sin PostgreSQL; API real separada | Demo local no es segura ni multiusuario; las modificaciones no se sincronizan entre modos |
| Autenticación JWT + bcryptjs | Contraseñas hasheadas en PostgreSQL, roles comprobados en cada petición | Sin recuperación, rotación, rate limiting o alta de usuarios desde UI; no usar cuentas demo en producción |
| CSV en lugar de XLSX | Exporta rápido sin dependencias extra | No incluye formato nativo Excel ni múltiples hojas; importar con separador ; |
| Azure Boards/Pipelines | Historias y CI reproducible en un repo | No se han creado recursos ni ejecutado pipelines; requiere configuración del líder técnico |

## Modelo de datos

User 1:N Movement; Product 1:N Movement; Category 1:N Product; Supplier 1:N Product (proveedor principal opcional); MovementReason clasifica cada tipo por nombre, conservado como texto histórico en Movement.

## Contrato API (prefijo /api)

| Método | Ruta | Permiso |
|---|---|---|
| POST | /auth/login | Público |
| GET | /inventory/snapshot | Sesión |
| POST | /inventory/products | Admin |
| PATCH | /inventory/products/:id | Admin (formulario completo) |
| POST | /inventory/categories | Admin |
| POST | /inventory/suppliers | Admin |
| POST | /inventory/reasons | Admin |
| POST | /inventory/movements | Admin u operador |

No hay endpoints de eliminación de productos ni movimientos. Los reportes se derivan del snapshot en el cliente para este MVP. El usuario debe comprobar inventario antes de autorizar cambios en producción.

### Ejemplo de salida

```json
{"productId":"<ID del producto>","type":"OUT","quantity":25,"expectedStock":185,"reason":"Consumo interno","reference":"REQ-001","destination":"Mantenimiento"}
```

Resultado esperado: before=185, delta=-25, after=160. La API calcula el resultado; no acepta actor ni stock resultante del cliente.

## Validación pendiente

Se verificó sintaxis TypeScript por transpilación y se ejecutaron pruebas puras de reglas y datos ficticios. No se instalaron paquetes (sin DNS de npm en el entorno), ni se ejecutó build React/Nest, ni se levantó PostgreSQL. Validar instalación, Prisma generate/db push, compilación, concurrencia real, CORS y autorización real antes de presentar el modo API como probado.

La demo HTML autónoma fue generada como respaldo; su apertura automatizada fue bloqueada por las políticas del navegador del entorno, por lo que requiere una prueba local. No se utilizaron imágenes ni datos reales de Contec Solutions. No se creó ni modificó un repositorio remoto.
