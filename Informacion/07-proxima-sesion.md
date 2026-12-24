# Estado actual y próxima sesión

> Se reescribe entero al final de cada sesión. Es la foto de dónde estamos.

**Última actualización:** 2026-12-23 (sesión 21)

## Dónde estamos

**Clases 1 a 12 cerradas.** Tres cáscaras sobre una sola lógica, las tres al día:

    Asistente/
      logica.js         ← renglon, estaVencida (reglas únicas), agregar (normaliza fecha ""),
                          completar, eliminar, editar, listar*, ordenar, armarAviso.
      almacenamiento.js ← guardar / cargarTareas (Node).
      asistente.js      ← terminal: 9 comandos.
      aviso.js          ← ventanita con `msg`; tarea de Windows AvisoAsistente 09:00.
      index.html, web.js← página con fecha (calendario), renglon, botones Todas/Vencidas.

**27 tests en verde.** La web y la terminal **siguen guardando en lugares distintos**
(localStorage vs tareas.json).

## Cómo arrancar la próxima sesión

1. **Preguntar UNA vez si le aparece el aviso de las 9** y si le sirve (no lo contestó en
   las dos veces anteriores).
2. Repreguntar algo de `06-conceptos.md` (sugerido: `return` dentro del `forEach`).
3. **Elegir la Clase 13** del mapa que se le dio en la 21:
   - **Terminal y web con las mismas tareas** (servidor local con `node:http`, `fetch`).
     Es lo más natural ahora: la web ya está al día y lo va a notar enseguida.
   - **Leer tus repos** (`fs.readdirSync` + `git status` con `execSync`).
   - Integraciones (calendario/mail), servidor en internet, agentes de Claude.

**Antes del primer paso:** el para qué en el chat, con antes/después, y que lo repita.

## EL FORMATO QUE PIDIÓ (sesión 18) — vigente

- Pasos numerados, una acción concreta por número.
- Tabla de partes para expresiones nuevas.
- Qué copiar y de dónde (archivo + línea, o texto para `Ctrl + F`).
- El comando exacto a correr en cada paso.
- No se le escribe la solución.

## Cómo enseñarle — calibrado en sesiones 2 a 21

1. El para qué en el chat, concreto, repetido por él.
2. Pasos numerados (arriba).
3. Mostrarle la consecuencia corriendo/simulando el código (sesión 21: simular la fecha
   vacía mostró que contaba como vencida).
4. Tablas comparativas con su propio código.
5. Copiar y después cambiar.
6. Esqueleto renglón por renglón cuando hay que reorganizar una función.
7. Un cambio por mensaje cuando se satura.
8. **Preguntarle si escribió él lo que no se le enseñó** — y si no contesta, volver a
   preguntar una vez. En la 21 apareció código ajeno dos veces y no lo contestó.
9. En cada test: "si rompo la función, ¿se pone en rojo?"
10. `Shift + Alt + F` y `Ctrl + S`.
11. Verificar siempre; en la web, preguntarle un dato concreto ("¿qué número tenía?").
12. No encadenar más de dos preguntas; preguntas concretas.
13. No imponerle predicciones. Si empieza a adivinar, frenar y achicar.
14. Errores de assert: copiar la línea `actual:`.
15. **Recordarle "función nueva → import" cada vez que crea una** (5 olvidos).
16. No ofrecerle cortar la sesión. Frustración: nombrarla, no consolarla.

## Para repreguntar sin aviso

- `return` dentro del `forEach`.
- `listarVencidas` (texto) vs `estaVencida` (true/false).
- `hoy` por parámetro → testabilidad (falló en la 20).
- `execSync`: qué es.
- `filter` vs `map`. `x || ""`. Espacios al concatenar.

## Detalles abiertos

- `armarAviso` dice "1 tareas" (plural fijo) y "Tienes".
- La prioridad no se puede elegir desde la web (solo terminal).
- `listarTareas` sigue importado en `web.js` sin uso.
- En la rama de `prioridad` de `asistente.js`, la constante interna se llama `pendientes`.
- `filtrarNoHecha` se queda a propósito.
- `web.js`, `asistente.js` y `aviso.js` sin tests.
- La web y la terminal guardan en lugares distintos.

## Recordatorio

Modo DURO: Claude no escribe su código. Ver `02-objetivo-y-metodo.md`, incluida la
enmienda sobre sintaxis al final.
