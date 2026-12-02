# Revisión — Clase 9 (cerrada)

**Fechas:** 2026-11-24, 2026-11-26 y 2026-12-01 (sesiones 16, 17 y 18)
**Estado:** **cerrada.** 9.A a 9.G y las cuatro preguntas. **23 tests en verde.**

## Sesión 18: parámetros, 9.E, 9.F, 9.G y cierre

**Ejercicio de parámetros** (`practica/parametros.js`). Primero escribió
`const nombre = ana` **adentro** de `saludar(nombre)` → `Identifier 'nombre' has already
been declared`. Ese error mostró la confusión de fondo: creía que el valor del parámetro
se pone adentro de la función. Con la tabla "adentro se usa / afuera está el valor / al
llamar entra" lo armó. Afuera usó `nombre` de nuevo (¿creía que tenían que coincidir?) y
al cambiarlo a `persona` vio que anda igual. Lo explicó bien: *"le paso un parámetro y la
función lo pone al lado del hola"*. Repreguntar en una o dos sesiones.

**9.E (ordenar).** Copió la forma genérica literal (`lista.sort((a, b) => numero)`).
**Reclamó, con razón:** "explicame paso por paso, no me tires enunciados y esperes que
de la nada escriba código". A partir de ahí, instrucciones numeradas de a un cambio, y
salió. Usó `a.fecha || ""` en vez del ternario (dijo que `||` era "or"; se le explicó el
valor por defecto). Test con `lista[0..2].texto` (le costó entender por qué tres
posiciones). Olvidó el `guardar` y no corrió el comando hasta que se le pidió dos veces.

**9.F (vencidas).** Copió `listarPendientes`, condición con tres partes y `&&`, salió a la
primera. El test falló por un typo en la fecha (`"20265-11-20"`): buen ejemplo de fecha
mal escrita que falla callada. Se confundió con el diff letra por letra de Node; se le
indicó copiar la línea `actual:`. Olvidó crear `hoy` en la cáscara. Contestó bien por qué
el test usa un `hoy` inventado y decidió que lo que vence hoy no está vencido ("todavía se
puede hacer").

**9.G (prioridad, "solo").** El plan en palabras lo dio bien (alta/media/baja, posición
5, función tipo `listarPendientes` con la prioridad como parámetro, las viejas se dejan).
Eligió la opción A (prioridad solo con fecha). Igual necesitó los pasos numerados para
escribirlo: **no lo hizo solo**, pero sí lo diseñó solo. Olvidó el `push` del dato, la
rama del comando (la ayuda lo delató) y usó `"Alta"` con mayúscula en el test.

**Preguntas de cierre**

1. *JSON y `Date`:* "vuelve texto"; del motivo recordaba solo la zona horaria.
2. *`filter` vs `map`:* contestó por el resultado, no por lo que devuelve la función de
   adentro. Se le dio la tabla.
3. *Números en `pendientes`:* "no tenían el mismo orden". Impreciso; se le marcó la
   consecuencia (completar otra tarea sin aviso).
4. *`hoy` por parámetro:* bien.

## Lo que entregó

- **9.A** (`practica/fechas.js`): vio el día 30 por la zona horaria, el `Date` que vuelve
  `string` de JSON, la comparación de textos sin ceros, y la fecha de hoy en variable.
- **9.B:** `agregarTarea(tareas, texto, fecha)`; la cáscara pasa `process.argv[4]`;
  `listarTareas` muestra `(Sin fecha)` o la fecha. Test `"Fechas"`. Tests de formato
  actualizados copiando el `+ actual`.
- **9.C:** `editarTarea(tareas, numero, nuevoTexto)` copiando `completarTarea`, dos tests,
  comando `editar`. **Apareció solo en la ayuda** gracias al 8.B.
- **9.D:** `filtrarNoHecha` con `filter` (+ test). Comando `pendientes`. Se chocó con la
  trampa de los números (`completar 1` desde pendientes completa otra). Se resolvió con
  `listarPendientes(tareas)`: `forEach` sobre **todas** + `if` + `push` del renglón con
  `i + 1` + `join`. Los números ahora coinciden con `listar`.

## Lo flojo, y por qué

**1. Parámetro vs valor, otra vez.** En el test de editar usó `nuevoTexto` (el nombre del
parámetro de `logica.js`) → `ReferenceError`. Es exactamente la repregunta que contestó
mal al arrancar ("le llegaría un archivo"). **Sigue sin estar firme** aunque se explicó
tres veces. Necesita un ejercicio dedicado en `practica/`, de otro dominio.

**2. Métodos sin objeto adelante.** `forEach(...)` suelto (como `getDate()` suelto en la
sesión 16). Y después `lista.forEach` sobre la lista **vacía** que acababa de crear, dos
veces seguidas, aun con tabla. Se destrabó recién diciéndole la palabra (`tareas`).

**3. Mezcla de cosas de otros archivos:** `assert.equal[4]` adentro de `logica.js` (quiso
poner `process.argv[4]`, que igual no va en la lógica). `.text` en vez de `.texto`.

**4. Imports olvidados, tres veces** (`editarTarea` en el test, `editarTarea` y
`listarPendientes` en `asistente.js`). Regla para recordarle: función nueva → import.

**5. Cierres de bloque** (`push(t)  })` dejando el `if` abierto → `SyntaxError` que rompió
todo). El dibujo con un cierre por renglón y `Shift + Alt + F` lo arreglaron.

**6. `length` de un texto vs de una lista** (copió el test de `filtrarNoHecha` para
`listarPendientes`: `27 !== 1`). Quedó pendiente al irse.

**7. "Listo" sin correr**, varias veces (la constante `editar` sin crear rompía todo el
programa).

## Lo que salió bien

- Resolvió solo el ternario de `(Sin fecha)` al final de la sesión 16.
- `editarTarea` copiando `completarTarea`: reconoció bien que editar **cambia un dato** y
  eliminar **saca**.
- Respondió bien "¿qué test se pone en rojo si borrás la línea 46?" y por qué.
- Entendió la trampa de los números en cuanto vio la tabla `listar` / `pendientes`.
- La analogía de **la lista del colegio** ("el profe lee los ausentes por su número") fue
  lo que destrabó el diseño de `listarPendientes`. El camino de `indexOf` lo perdió.

## Decisión de diseño que quedó

`filtrarNoHecha` ya no la usa la terminal (la usa solo su test). Se puede reutilizar en
9.F (`vencidas` = no hechas + fecha pasada) o borrar. Que lo decida él.
