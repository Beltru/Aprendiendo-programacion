# Revisión — Clase 13 (cerrada)

**Fecha:** 2026-12-30 (sesión 22) — primera clase con el formato corto (2 pasos).
**Estado:** **cerrada.** 27 tests en verde (la clase no tocó la lógica).

## Lo que entregó

- **13.A:** `Asistente/servidor.js` con `http.createServer((pedido, respuesta) => ...)` y
  `listen(3000)`. Primer intento: la función fuera de los paréntesis de `createServer`, sin
  cerrar, el `listen` adentro y dos nombres (`server`/`servidor`). Con la tabla lo corrigió.
- **13.B:** responde `listarTareas(tareas)`, con `cargarTareas` **adentro** de la función
  (relee en cada pedido) y el `setHeader` de UTF-8.

## Lo flojo

- Estructura de función pasada como argumento (`createServer((a, b) => {...})`): mismo
  tropiezo que con `addEventListener` en la Clase 7.
- Usar una variable sin `const`.
- `setHeader` después de `end`.
- No reinició el servidor tras cambiar el código: el navegador mostraba la versión vieja y
  el puerto quedó ocupado (`EADDRINUSE`). Lección vista en vivo.

## Lo que salió bien

- Preguntas de cierre bien: el servidor "queda prendido" y la versión cambia al
  reiniciarlo; la tarea agregada desde la terminal aparece "porque usan el mismo JSON" (se
  le completó: también porque `cargarTareas` está adentro de la función).
- El formato corto: la clase entera en una sesión sin desgaste aparente.
