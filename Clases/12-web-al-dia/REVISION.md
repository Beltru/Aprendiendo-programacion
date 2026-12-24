# Revisión — Clase 12 (cerrada)

**Fecha:** 2026-12-23 (sesión 21)
**Estado:** **cerrada** en una sesión. 12.A a 12.D. **27 tests en verde.**

## Lo que entregó

- **12.A:** `web.js` usa `renglon(t, i)`. Primero escribió
  `renglon(i + 1, t.descripcion, t.completada)` (propiedades que no existen;
  probablemente autocompletado, no lo contestó). Con la tabla de parámetros lo corrigió.
- **12.B:** `<input type="date" id="fecha">`, `inputFecha.value` a `agregarTarea`.
  Trampa: sin fecha el navegador manda `""` → mostraba `()` y `armarAviso` la contaba
  como **vencida** (`"" < hoy` es `true`). Arreglo en la lógica: `fecha: fecha ||
  undefined`, con test.
- **12.C:** `estaVencida(t, hoy)` devuelve la condición (como `estaEnRango`). La usan
  `listarVencidas` y `armarAviso`. La regla vive en un solo lugar. Test con `true`/`false`.
- **12.D:** botones Todas / Vencidas, `let filtro`, eventos que cambian el filtro y
  redibujan, y en `dibujar` un `if (...) { return; }` al principio del `forEach` para
  saltear. Números conservados (lo verificó en el navegador).

## Lo flojo, y por qué

**1. Código que no escribió él, dos veces** (`t.descripcion`/`t.completada`, y en 12.D un
bloque `listaFiltrada = lista.filter(...)` que además no se usaba). Se le preguntó si era
autocompletado y **no contestó** ninguna de las dos. Ese bloque, de "arreglarse", habría
reintroducido la trampa del 9.D, peor: con botones que completan la tarea equivocada.

**2. Import olvidado, quinta vez** (`estaVencida` en el test).

**3. Pasos a medias con "listo":** el tercer argumento de `agregarTarea` en la web, el
test de la fecha vacía, el `if/return` del filtro. Cada uno necesitó un segundo mensaje.

**4. Preguntas de cierre:** no recordaba en qué función estaba la regla (con pista: sí).
Creía que `listarVencidas` devuelve "una lista .json" (es un texto).

## Lo que salió bien

- El para qué, dicho con sus palabras antes de empezar.
- La razón del arreglo en la lógica: *"para que esté también en la terminal y no solo en
  la web"*. Bien.
- `estaVencida` con `return` de la condición, a la primera.
- Los tests cuidaron el refactor de `estaVencida` sin que se pusiera nada en rojo.
