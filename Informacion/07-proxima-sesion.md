# Estado actual y próxima sesión

> Se reescribe entero al final de cada sesión. Es la foto de dónde estamos.

**Última actualización:** 2026-12-14 (sesión 20)

## Dónde estamos

**Clases 1 a 11 cerradas.** El asistente tiene **tres cáscaras sobre una sola lógica**:

    Asistente/
      logica.js         ← renglon, agregar/completar/eliminar/editar, listar, pendientes,
                          ordenar, vencidas, prioridad, armarAviso. Todo testeado.
      almacenamiento.js ← guardar / cargarTareas (Node).
      asistente.js      ← terminal: 9 comandos.
      aviso.js          ← NUEVO: arma el aviso y lo muestra con `msg` (execSync).
      index.html, web.js← la página (todavía sin nada de las Clases 9 a 11).

**25 tests en verde.**

**Tarea programada de Windows `AvisoAsistente`:** todos los días 09:00, hace
`cd /d C:\dev\Aprendiendo-programacion && node Asistente\aviso.js`. Para sacarla:
`schtasks /delete /tn "AvisoAsistente" /f`. Si se mueve el repo, hay que recrearla.

## Cómo arrancar la próxima sesión

1. Preguntarle **si le apareció el aviso** a las 9 los días que prendió la compu, y si le
   sirvió o le molestó (decidió que la ventana aparezca aunque no haya nada).
2. Repreguntar el motivo de `hoy` por parámetro (no lo retuvo).
3. **Elegir la Clase 12.** Opciones:
   - **Todo a la web** (la página está muy atrás: sin fechas, editar, filtros, prioridad).
     Usar `renglon` en `web.js`.
   - **Que la terminal y la web compartan las tareas** (hoy guardan en lugares
     distintos): trae un servidor local chico (`node:http`), `fetch`. Es el puente hacia
     "avisar con la compu apagada".
   - **Leer el disco y los repos** (etapa 9): que el asistente liste sus repos y su estado
     con `git` vía `execSync`, que ya conoce.

**Antes del primer paso:** el para qué en el chat, con antes/después, y que él lo
repita. Funcionó en la 20.

## EL FORMATO QUE PIDIÓ (sesión 18) — vigente

- Pasos numerados, una acción concreta por número.
- Tabla de partes para expresiones nuevas.
- Decirle **qué copiar y de dónde** (archivo + número de línea, o el texto para buscar con
  `Ctrl + F` si el archivo está cambiando).
- **El comando exacto a correr** en cada paso (en la 20 preguntó "¿qué tengo que
  correr?").
- No se le escribe la solución.

## Cómo enseñarle — calibrado en sesiones 2 a 20

1. El para qué en el chat, concreto, repetido por él, antes de los pasos.
2. Pasos numerados (arriba).
3. Mostrarle la consecuencia corriendo el código (tabla de 4 tareas de prueba en 11.A).
4. Tablas comparativas, antes/después con su propio código.
5. Copiar y después cambiar.
6. **Cuando hay que reorganizar una función, darle el esqueleto completo renglón por
   renglón con `???`** (en la 20 pisó código al editar sin el esqueleto).
7. Un cambio por mensaje cuando se satura.
8. Analogías (lista del colegio, formulario, "execSync es el puente").
9. Preguntarle qué hace la sintaxis que no se le enseñó.
10. En cada test: "si rompo la función, ¿se pone en rojo?"
11. `Shift + Alt + F` y `Ctrl + S`.
12. Verificar siempre corriendo; pedirle la salida pegada.
13. No encadenar más de dos preguntas; preguntas concretas con su código.
14. No imponerle predicciones.
15. Si empieza a adivinar, frenar y achicar.
16. Errores de assert: copiar la línea `actual:`.
17. No ofrecerle cortar la sesión. Frustración: nombrarla, no consolarla.

## Para repreguntar sin aviso

- **`hoy` por parámetro → testabilidad** (fallado en la 20).
- `execSync`: qué es y por qué `msg * aviso` suelto no es JS.
- ¿Dónde cambiás `[✓]` por `[HECHA]`? (en `renglon`).
- `filter` vs `map`. `x || ""`. Espacios al concatenar con `+`.

## Detalles abiertos

- `armarAviso` dice "1 tareas" (plural fijo). Y "Tienes" (tuteo) — detalle de estilo.
- En la rama de `prioridad` de `asistente.js`, la constante interna se llama `pendientes`.
- `filtrarNoHecha` se queda a propósito (decisión suya).
- Test `"Fechas"` con nombre poco descriptivo. `tareas.json` con repetidas.
- `web.js`, `asistente.js` y `aviso.js` sin tests.
- La web y la terminal guardan en lugares distintos.

## Recordatorio

Modo DURO: Claude no escribe su código. Ver `02-objetivo-y-metodo.md`, incluida la
enmienda sobre sintaxis al final.
