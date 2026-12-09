# Estado actual y próxima sesión

> Se reescribe entero al final de cada sesión. Es la foto de dónde estamos.

**Última actualización:** 2026-12-09 (sesión 19)

## Dónde estamos

**Clases 1 a 10 cerradas.** El asistente de terminal:

    agregar "texto" [AAAA-MM-DD] [alta|media|baja]
    listar, eliminar N, completar N, editar N "texto"
    pendientes, ordenar, vencidas, prioridad alta

`logica.js` arranca con `renglon(t, i)`, el **único** lugar donde se arma el renglón de
una tarea (muestra fecha o "Sin fecha", [✓]/[ ], y " Prioridad: x" si tiene). Las cuatro
funciones de listar la llaman. **23 tests en verde.**

## Cómo arrancar la próxima sesión

**Elegir con él la Clase 11.** Quedan:

1. **Todo a la web** (corta): la página no tiene nada de las Clases 9 y 10. Puede usar
   `renglon` directo en `web.js` (¡y ver que la fuente única también sirve entre
   cáscaras!).
2. **Que te avise sin abrirlo** (etapa 10, proactivo). La vez pasada lo entendió mal
   ("solo las vencidas"): explicárselo con el ejemplo "prendés la compu y te aparece
   una notificación con lo que vence".

**Antes del primer paso de cualquier clase:** decirle en el chat **para qué** sirve, con
un antes/después concreto, y **que lo repita con sus palabras**. (Sesión 19: hizo toda
la clase sin entender el para qué.)

## EL FORMATO QUE PIDIÓ (sesión 18) — sigue vigente y funciona

- Pasos numerados, una acción concreta por número.
- Tabla de partes para expresiones nuevas.
- Señalar qué copiar. **Con `Ctrl + F` y el texto a buscar, no con números de línea**
  si el archivo está cambiando (en la 19 se corrieron y copió la línea equivocada).
- La regla dura no cambia: no se escribe la solución.

## Cómo enseñarle — calibrado en sesiones 2 a 19

1. **El para qué en el chat, concreto y repetido por él**, antes de los pasos.
2. Pasos numerados (arriba).
3. Mostrarle la consecuencia corriendo el código.
4. Tablas comparativas, sobre todo antes/después con **su propio** código.
5. Copiar y después cambiar.
6. Un cambio por mensaje cuando se satura.
7. Analogías (lista del colegio, formulario con casilleros).
8. Preguntarle qué hace la sintaxis que no se le enseñó.
9. En cada test: "si rompo la función, ¿se pone en rojo?"
10. `Shift + Alt + F` y **`Ctrl + S`** (en la 19 olvidó guardar).
11. **Verificar siempre corriendo, y pedirle la salida pegada.**
12. No encadenar más de dos preguntas sobre lo mismo; preguntas concretas.
13. No imponerle predicciones.
14. Si empieza a adivinar, frenar y achicar.
15. Errores de assert: que copie la línea `actual:`.
16. No ofrecerle cortar la sesión. Frustración: nombrarla, no consolarla.

## Para repreguntar sin aviso

- ¿Dónde cambiás `[✓]` por `[HECHA]`? (No supo en el cierre.)
- ¿Para qué sirvió `renglon`? (Que lo diga sin ayuda.)
- `filter` vs `map`: qué devuelve la función de adentro.
- ¿Por qué `ordenar` guarda y `pendientes` no?
- `x || ""`. Espacios al concatenar con `+`.

## Detalles abiertos

- `filtrarNoHecha` se queda a propósito (decisión suya), sin uso en la terminal.
- Test `"Fechas"` con nombre poco descriptivo. `tareas.json` con repetidas.
- En la rama de `prioridad` de `asistente.js`, la constante interna se llama
  `pendientes` (pisa el nombre del comando).
- `web.js` y `asistente.js` sin tests. La web sin nada de las Clases 9 y 10.
- La web y la terminal guardan en lugares distintos (servidor, clase futura).

## Recordatorio

Modo DURO: Claude no escribe su código. Ver `02-objetivo-y-metodo.md`, incluida la
enmienda sobre sintaxis al final.
