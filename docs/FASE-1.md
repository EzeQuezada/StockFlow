# Fase 1 · Definición y alcance

**Proyecto:** StockFlow Industrial · MVP 0.1  
**Contexto:** prototipo personal adaptable a empresas de materiales de construcción y almacenes industriales; no es una solución encargada ni validada por Contec Solutions.  
**Objetivo:** controlar existencias, registrar movimientos con trazabilidad y mostrar indicadores para la toma de decisiones.

## 1. Hipótesis del problema

Los procesos manuales o poco integrados pueden generar diferencias de inventario, faltantes, compras innecesarias y dificultad para conocer el destino de materiales. Debemos confirmar estas hipótesis con el personal de almacén antes de recomendar una implantación.

## 2. Navegación

- Dashboard: productos activos, alertas, número de entradas y salidas, valor referencial y actividad reciente.
- Administración: consulta de usuarios y perfiles (Administrador/Operador).
- Inventario > Productos: pantalla independiente con catálogo, búsqueda, filtros, alta, edición, desactivación, categorías y proveedores en modales.
- Inventario > Movimientos: formulario unificado para entrada, salida y ajuste; historial y pestaña de configuración de motivos.
- Ventas: reservado para versión posterior; no simula facturación.
- Reportes: existencias y Kardex por producto, exportación CSV compatible con Excel.

## 3. Requerimientos y criterios de aceptación

| ID | Historia de usuario | Criterio |
|---|---|---|
| SF-01 | Como usuario, quiero iniciar sesión | Credenciales válidas; acceso restringido; perfil visible |
| SF-02 | Como administrador, quiero registrar productos | SKU único; campos validados; existencias iniciales en cero |
| SF-03 | Como administrador, quiero clasificar productos | Categoría y proveedor principal seleccionables; creación de maestros |
| SF-04 | Como operador, quiero recibir mercancía | Entrada positiva; suma al stock; motivo y referencia |
| SF-05 | Como operador, quiero despachar mercancía | Salida positiva; destino obligatorio; rechazar si excede existencias |
| SF-06 | Como operador, quiero conciliar conteo físico | Ajuste registra cantidad contada, diferencia, antes/después y motivo |
| SF-07 | Como usuario, quiero conocer existencias y alertas | Stock calculado; alerta cuando stock <= mínimo |
| SF-08 | Como usuario, quiero consultar Kardex | Ver movimientos y responsables, filtrar por producto/fecha y exportar |
| SF-09 | Como administrador, quiero proteger datos | Roles verificados en API; no hay eliminación de historial; desactivación solo con stock cero |

## 4. Decisiones de alcance

Se prioriza un almacén, cantidades enteras por unidad, un proveedor principal por producto y un costo unitario referencial. No incluye ventas, facturación, compras, lotes, múltiples almacenes, fotografías/códigos de barras, edición de proveedores/categorías, alta de usuarios por interfaz, ni valoración FIFO. No usar para operaciones reales sin levantamiento, pruebas, seguridad y aceptación de la empresa.

## 5. Indicadores

- Productos activos: cantidad de SKU activos.
- Stock bajo: productos activos con existencia menor o igual a su mínimo.
- Entradas/salidas: número de movimientos por tipo; no se suman sacos con galones.
- Valor referencial: suma de existencia × costo actual, no valor contable ni costo histórico.

## 6. Validación del negocio durante la entrevista

Preguntar: ¿qué sistema usan actualmente?, ¿cómo registran recepción y despacho?, ¿qué unidades y ubicaciones manejan?, ¿qué personas autorizan movimientos?, ¿qué información necesitan para reportes?, ¿existe ERP/contabilidad con el que deba integrarse? Presentar el prototipo como base de conversación, no como propuesta de reemplazar una plataforma sin diagnóstico.
