# Estado actual y próxima sesión

> Se reescribe entero al final de cada sesión. Es la foto de dónde estamos.

**Última actualización:** 2026-12-30 (sesión 22)

## Dónde estamos

**Clases 1 a 13 cerradas.** NUEVO: `Asistente/servidor.js` (Clase 13) responde
`listarTareas` de `tareas.json` en `http://localhost:3000`, releyendo el archivo en cada
pedido. Cuatro cáscaras sobre una sola lógica:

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

1. **Sesión 22: dijo que el proyecto lo aburre.** Se pasó a clases cortas. Preguntarle
   cómo le resultó la 13 en ese formato (sin insistir).
2. **Clase 14 (2 pasos):** que el servidor responda las tareas como **JSON** (no texto),
   y que `web.js` las pida con `fetch` a `http://localhost:3000` en vez de leer
   `localStorage`. Ojo: la web la abre Live Server (otro puerto) → va a aparecer el
   error de **CORS**; el servidor tiene que mandar el header
   `Access-Control-Allow-Origin`. Ponerlo en la Referencia antes de que lo choque, o
   dejarlo chocar y explicarlo (el error es buen aprendizaje, pero cuidar el desgaste).
   `fetch` es asíncrono: `await` / `.then` es concepto nuevo, darlo en la Referencia con
   forma genérica.
3. **Clase 15 (3 pasos):** agregar, completar y eliminar desde la web guardan en el
   servidor (POST). Ahí terminal y web comparten una sola lista.
4. Después del mapa: repos, integración, servidor en internet, agentes, cierre.

**Antes del primer paso:** el para qué en una o dos líneas (no más: le cansa el overhead).

## CLASES CORTAS (pedido del 2026-12-30) — vigente

Dijo que el proyecto lo aburre, que siente el aprendizaje lento y que a las 8 de la noche
las clases largas (hasta el paso G) se le hacen eternas. **Cada clase: 2 o 3 pasos como
máximo, terminable en una sesión.** Los temas grandes se parten en varias clases. Ver la
enmienda al final de `02-objetivo-y-metodo.md`.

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
