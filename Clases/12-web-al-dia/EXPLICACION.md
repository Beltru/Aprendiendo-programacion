# Clase 12, el panorama completo

> Clase corta. Leela antes de los pasos.

---

## 1. Para qué

**Hoy:** la página web quedó en la Clase 7. No muestra fechas ni prioridad, no deja poner
fecha y no filtra. Para usar todo lo de las Clases 9 a 11 tenés que ir a la terminal.

**Después de esta clase:** la página muestra cada tarea con su fecha y su prioridad, te
deja elegir la fecha con un calendario al agregar, y tiene dos botones: **Todas** y
**Vencidas**.

## 2. Por qué es corta

**Casi toda la lógica ya está escrita y testeada.** Esta clase es conectar la página con
funciones que existen:

| Lo que querés en la web | Ya lo tenés en `logica.js` |
|---|---|
| Ver fecha y prioridad | `renglon` |
| Guardar la fecha | `agregarTarea` (ya recibe la fecha) |
| Saber si una tarea está vencida | La condición de `listarVencidas`... (ver sección 4) |

## 3. La trampa que vas a encontrar

El campo de fecha del navegador (`<input type="date">`) te da la fecha justo en el formato
que elegimos, `"AAAA-MM-DD"`. Muy cómodo.

Pero si el usuario **no elige fecha**, no te da `undefined`: te da `""`, el texto vacío.
Es la misma diferencia que te encontraste en la Clase 7 con las tareas vacías: la terminal
manda `undefined` y el navegador manda `""`. Vas a ver qué rompe eso.

## 4. Una limpieza en el camino

La condición "esta tarea está vencida" (`no hecha && tiene fecha && fecha < hoy`) hoy está
escrita **dos veces**: en `listarVencidas` y en `armarAviso`. Si la escribís también en la
web, serían **tres**.

Así que primero la sacás a una función, `estaVencida(t, hoy)`, como hiciste con `renglon`.
Las tres la usan. Y la regla de "qué es vencida" queda en un solo lugar.
