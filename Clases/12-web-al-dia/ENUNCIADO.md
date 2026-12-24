# Clase 12 — La web al día

**Leé `EXPLICACION.md` antes de empezar.** La página se abre con Live Server.

**Red de seguridad:** `node --test` en verde después de cada paso que toque `logica.js`.
Lo de la web se prueba a mano: abrí la página y fijate.

---

### Paso 12.A — `renglon` en la web

En `web.js`, cada tarea arma su propio texto (con el formato viejo). Que use `renglon`.

**Listo cuando:** la página muestra fecha y prioridad de cada tarea, igual que `listar`.

### Paso 12.B — Fecha al agregar

1. En `index.html`, un `<input type="date">` con un `id`, al lado del de texto.
2. En `web.js`, al apretar Agregar, pasarle a `agregarTarea` también la fecha elegida.
3. Probá agregar una tarea **sin** elegir fecha. ¿Qué muestra? ¿Por qué?
4. Arreglalo en la **lógica**, no en la web (así vale para todas las cáscaras). Con test.

**Listo cuando:** con fecha se muestra la fecha; sin fecha se muestra "Sin fecha".

### Paso 12.C — `estaVencida`

1. En `logica.js`, una función `estaVencida(t, hoy)` que devuelva `true` o `false`.
2. Que `listarVencidas` y `armarAviso` la usen en vez de repetir la condición.
3. Un test para `estaVencida`.

**Listo cuando:** la condición de vencida aparece una sola vez en `logica.js` y todo en
verde.

### Paso 12.D — Botones Todas / Vencidas

1. En `index.html`, dos botones.
2. En `web.js`, una variable que recuerde qué filtro está elegido.
3. En `dibujar`, si el filtro es "vencidas", dibujar solo las que `estaVencida` diga que sí.
   **Con su número de siempre** (acordate del 9.D).

**Listo cuando:** apretás Vencidas y ves solo las vencidas, con los números de `listar`.

---

## Preguntas de cierre

1. ¿Cuántas veces está escrita ahora la regla de "vencida"? ¿Y antes de la clase?
2. ¿Por qué el arreglo de la fecha vacía va en la lógica y no en `web.js`?
3. En la web filtrás sin `listarVencidas`. ¿Por qué no te sirve esa función acá?
