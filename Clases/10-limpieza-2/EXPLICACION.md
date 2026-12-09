# Clase 10, el panorama completo

> Clase corta. Leela entera antes de los pasos: son cinco minutos.

---

## 1. El problema

Abrí `Asistente/logica.js` y buscá este pedazo:

    ` ${i + 1}. ${t.texto} (${t.fecha === undefined ? "Sin fecha" : t.fecha}) ${t.hecha ? "[✓]" : "[ ]"}`

Es el **renglón** de una tarea, y está **copiado cuatro veces**: en `listarTareas`,
`listarPendientes`, `listarVencidas` y `listarPorPrioridad`.

Hoy funciona. Pero si mañana querés que el renglón muestre la prioridad, tenés que
cambiarlo en cuatro lugares. Y si te olvidás de uno, `listar` muestra una cosa y
`pendientes` otra.

Es **el mismo problema del 8.B**, un nivel más arriba. En el 8.B era un texto repetido, y
la solución fue escribirlo una vez en una lista. Acá es **un pedazo de código** repetido,
y la solución es escribirlo una vez en **una función**.

## 2. La solución: una función que arma el renglón

Una función nueva, `renglon(t, i)`, que recibe una tarea y su posición y **devuelve** el
texto del renglón. Las cuatro funciones de listar, en vez de tener el template copiado,
la llaman.

Fijate que esto es justo lo que practicaste con `saludar(nombre)`: una función que recibe
algo por parámetro y devuelve un texto armado con eso.

## 3. Esta vez los tests SÍ te cuidan

En la Clase 8 tocaste `asistente.js`, que no tiene tests, y había que probar todo a mano.
Esta vez es distinto:

| Función que vas a tocar | ¿Tiene test que compare el texto exacto? |
|---|---|
| `listarTareas` | Sí, dos |
| `listarPendientes` | Sí |
| `listarVencidas` | Sí |
| `listarPorPrioridad` | Sí |

Si al mover el template rompés algo, aunque sea un espacio, **un test se pone en rojo**.
Esos tests "frágiles" que te hicieron renegar por un espacio, acá son tu red de seguridad.

## 4. La prueba de que valió la pena

Después del refactor, vas a hacer que el renglón **muestre la prioridad**. Si la limpieza
está bien hecha, es un cambio en **un solo lugar**, y aparece en los cuatro comandos a la
vez.

## 5. Y dos detalles sueltos

- `filtrarNoHecha` ya no la usa nadie, salvo su test. ¿Se queda o se va?
- El mensaje de ayuda dice "Para completar o eliminar..." y `editar` también lleva número.
