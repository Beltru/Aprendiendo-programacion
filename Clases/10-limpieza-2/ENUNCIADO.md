# Clase 10 — Limpieza 2: el renglón en un solo lugar

**Leé `EXPLICACION.md` antes de empezar.**

**Red de seguridad:** después de cada paso, `node --test` da **23 en verde**, salvo donde
el paso dice lo contrario. Pegá la salida.

---

### Paso 10.A — La función `renglon`

1. En `logica.js`, arriba de todo, una función nueva `renglon` con **dos parámetros**: la
   tarea y su posición (`t` e `i`).
2. Adentro, un `return` del template del renglón. Copialo de `listarTareas`, tal cual.
3. Exportala.

**Listo cuando:** `node --test` sigue en 23 (todavía nadie la usa).

### Paso 10.B — Usarla en las cuatro

De a una función por vez, corriendo `node --test` después de cada una:

1. `listarTareas`: en lugar del template, llamá a `renglon` pasándole la tarea y la
   posición que ya tenés ahí.
2. `listarPendientes`: lo mismo, adentro del `push`.
3. `listarVencidas`: lo mismo.
4. `listarPorPrioridad`: lo mismo.

**Listo cuando:** el template aparece **una sola vez** en todo `logica.js` (buscalo con
`Ctrl + F`), y los 23 siguen en verde.

### Paso 10.C — Mostrar la prioridad (la prueba)

Hacé que el renglón muestre la prioridad **solo si la tarea tiene una**. El cambio va en
**un solo lugar**.

**Listo cuando:** `listar`, `pendientes`, `vencidas` y `prioridad alta` muestran la
prioridad de `llamar al banco`, y actualizaste los tests que se pusieron en rojo.
Contame **cuántos lugares tocaste** para que aparezca en los cuatro comandos.

### Paso 10.D — Detalles sueltos

1. Decidí qué hacer con `filtrarNoHecha` (y con su test), y explicá por qué.
2. Que el mensaje de ayuda mencione también a `editar` cuando habla del número.

**Listo cuando:** 23 en verde (o 22, si borraste `filtrarNoHecha` con su test), y el
mensaje de ayuda pegado.

---

## Preguntas de cierre (concretas)

1. Si mañana querés que el renglón muestre `[HECHA]` en vez de `[✓]`, ¿cuántas líneas tocás?
2. En la Clase 8 tocaste `asistente.js` y nada te avisaba. ¿Qué te avisaba esta vez?
3. En `renglon(t, i)`, si `listarPendientes` la llama con la tarea `"comprar pan"` y la
   posición `3`, ¿qué vale `i` adentro de `renglon`?
