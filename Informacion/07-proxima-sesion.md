# Estado actual y próxima sesión

> Se reescribe entero al final de cada sesión. Es la foto de dónde estamos.

**Última actualización:** 2026-12-01 (sesión 18)

## Dónde estamos

**Clases 1 a 9 cerradas.** El asistente de terminal tiene:

    agregar "texto" [AAAA-MM-DD] [alta|media|baja]   (prioridad solo si hay fecha)
    listar, eliminar N, completar N, editar N "texto"
    pendientes           ← listarPendientes: números de siempre
    ordenar              ← sort por fecha, sin fecha primero, y guarda
    vencidas             ← listarVencidas(tareas, hoy): no hechas con fecha < hoy
    prioridad alta       ← listarPorPrioridad(tareas, prioridad)

**23 tests en verde.** Todos los comandos aparecen solos en la ayuda (lista `comandos`).

## Cómo arrancar la próxima sesión

**Elegir con él la Clase 10.** Opciones:

1. **Llevar todo a la web** (clase corta): la página no tiene fechas, editar, filtros ni
   prioridad. La lógica ya está hecha y testeada; es solo cáscara. Consolida y es su
   terreno (Tailwind). Buen descanso después de una clase larga.
2. **Que corra solo** (etapa 10, proactivo): avisos de vencidas sin abrir el asistente.
   Ahora sí tiene sentido: hay fechas y `listarVencidas`. Trae tareas programadas y la
   pregunta del servidor.
3. **Limpieza 2** (corta): `filtrarNoHecha` sin uso, la ayuda que no menciona `editar`,
   nombres pisados (`pendientes` adentro de la rama de prioridad), `tareas.json` con
   repetidas, los tres `listar...` que repiten el mismo template del renglón (¡fuente
   única!: una función `renglon(t, i)` las limpiaría).

Sugerencia: la 3 es muy buena para él (detectar duplicación por sí mismo), pero
preguntarle. **Antes de los pasos, el `EXPLICACION.md`.**

## EL FORMATO QUE PIDIÓ (sesión 18) — aplicar siempre

> "Explicame paso por paso, no me tires enunciados y esperes que de la nada escriba
> código."

- **Pasos numerados, una acción concreta por número**: "1. Sumá X al import. 2. Copiá la
  rama de Y. 3. Cambiá Z por W."
- Para expresiones nuevas, **tabla de partes**: "parte 1 la fecha de `a`, parte 2
  `.localeCompare(`, parte 3 la fecha de `b`".
- Señalar el archivo y la línea exacta de lo que tiene que copiar.
- El **enunciado** sigue existiendo como mapa, pero en la sesión se le dan los pasos.
- La regla dura no cambia: no se le escribe la solución. Pero "la palabra exacta" (por
  ejemplo, "borrá `lista` y escribí `tareas`") está bien cuando ya falló o cuando la
  pieza es trivial.

## Cómo enseñarle — calibrado en sesiones 2 a 18

1. El mapa antes de los pasos, y **pasos numerados** (ver arriba).
2. Mostrarle la consecuencia corriendo el código, no argumentar.
3. Tablas comparativas.
4. Señalarle que algo ya lo escribió él, con archivo y línea.
5. Copiar y después cambiar (su molde: "copiá `listarPendientes` y cambiá el `if`").
6. Un cambio por mensaje cuando se satura.
7. Analogías de la vida real para el diseño (la lista del colegio, el formulario con
   casilleros para los parámetros).
8. Cuando no entiende qué contiene algo, que lo imprima.
9. Preguntarle qué hace cualquier sintaxis que no se le enseñó (`||`). Dice la verdad.
10. En cada test: "si rompo la función, ¿este test se pone en rojo?"
11. `Shift + Alt + F` después de cerrar bloques.
12. **Verificar siempre corriendo, y pedirle la salida pegada.** Sigue diciendo "listo"
    sin correr.
13. No encadenar más de dos preguntas sobre lo mismo.
14. Preguntas concretas, con un caso de su código.
15. No imponerle predicciones.
16. Si empieza a adivinar, frenar y achicar.
17. Para leer errores de assert: que copie la línea `actual:`, no el diff letra por letra.
18. No ofrecerle cortar la sesión (él avisa). Frustración: nombrarla, no consolarla.

## Para repreguntar sin aviso

- **Parámetros** (salió en la 18; confirmar que quedó).
- `filter` vs `map`: qué devuelve la función de adentro.
- Por qué `ordenar` guarda y `pendientes` no.
- `x || ""`.
- Función nueva → import. `length` de texto vs lista. Métodos con objeto adelante.

## Detalles abiertos

- `filtrarNoHecha` sin uso en la terminal.
- La ayuda dice "Para completar o eliminar..." y `editar` también lleva número.
- En la rama de `prioridad`, la constante se llama `pendientes` (pisa el nombre del
  comando). Se le sugirió renombrarla.
- El template del renglón está copiado en `listarTareas`, `listarPendientes`,
  `listarVencidas` y `listarPorPrioridad`: candidato a fuente única.
- `t.prioridad !== undefined` de más en `listarPorPrioridad`.
- `listar` no muestra la prioridad.
- Test `"Fechas"` con nombre poco descriptivo. `tareas.json` con repetidas.
- `web.js` y `asistente.js` sin tests. La web sin nada de la Clase 9.
- La web y la terminal guardan en lugares distintos (servidor, clase futura).

## Recordatorio

Modo DURO: Claude no escribe su código. Ver `02-objetivo-y-metodo.md`, incluida la
enmienda sobre sintaxis al final.
