# Bitácora

Orden cronológico. La entrada más nueva va **arriba**.

---
## 2026-12-30 — Sesión 22: "esto me está aburriendo" → clases cortas. Clase 13 cerrada

**Qué pasó**

Preguntó qué faltaba para terminar el proyecto (se le dio un mapa de 6 clases hasta el
Jarvis: compartir tareas, repos, integración, servidor en internet, agentes, cierre).
Después dijo, textual: *"esto ya me está aburriendo, no lo disfruto, siento que el
aprendizaje es lento o nulo, siempre lo hago tarde, tipo 8 de la noche, entonces se me
hace súper largo"*.

Se le mostró, con una tabla honesta, qué aprendió de verdad (parámetros, rutas, diseño) y
qué sigue igual (imports, "listo" sin correr, hoja en blanco). Se le dieron opciones
(sesiones cortas, cambiar el método, cambiar el proyecto, pausar). **Eligió: clases más
cortas, con menos pasos.** Quedó la enmienda en `02-objetivo-y-metodo.md`: 2 o 3 pasos por
clase, temas grandes partidos en varias clases.

Hizo la **Clase 13** (servidor mínimo, 2 pasos) en el formato nuevo: el servidor responde
las tareas de `tareas.json` en `localhost:3000`. Detalle en
`Clases/13-servidor/REVISION.md`.

**Al cerrar dijo: *"se me hizo mucho más liviana y cómoda"*.** El formato corto funciona.

**A vigilar:** si el formato corto le devuelve las ganas. Si a las próximas 2 o 3 clases
sigue sin disfrutarlo, retomar las otras opciones (cambiar método o pausa).

---
## 2026-12-23 — Sesión 21: Clase 12 (la web al día) cerrada

**Qué pasó**

Preguntó qué clases quedaban; se le dio el mapa (web al día, compartir tareas
terminal/web, repos, integraciones, servidor, agentes). Eligió **la más corta**: la web.
En una sesión: `renglon` en la web, calendario para la fecha, `estaVencida` como regla
única, y botones Todas/Vencidas que conservan los números. 27 tests. Detalle en
`Clases/12-web-al-dia/REVISION.md`.

**Lo valioso:** la trampa `""` vs `undefined` (Clase 7) volvió con la fecha y **hacía que
una tarea sin fecha contara como vencida en el aviso de las 9**. El arreglo fue en la
lógica y él explicó bien por qué.

**Lo que hay que mirar**

- **No contestó dos veces** si el código raro lo había escrito él o el autocompletado.
  Volver a preguntárselo directo la próxima vez que aparezca algo que no se le enseñó.
- **No contestó si le apareció el aviso de las 9** (se le preguntó dos veces). Preguntar
  de nuevo, una vez.
- Import olvidado por quinta vez.

---
## 2026-12-14 — Sesión 20: Clase 11 cerrada — el asistente avisa solo

**Qué pasó**

Primero objetó la opción proactiva: *"va a estar gastando recursos de la PC"*. Buena
objeción; se le mostró la diferencia entre un proceso que queda vivo y una tarea
programada que corre y termina. Eligió la tarea programada.

Resultado: `armarAviso(tareas, hoy)` en la lógica (con tests), `Asistente/aviso.js` como
**tercera cáscara**, `execSync("msg * " + aviso)` para la ventana, y una tarea de Windows
(`AvisoAsistente`, todos los días 09:00) creada con `schtasks`. Probada con
`schtasks /run`: la ventana apareció sin que él corriera nada. **Primer paso de reactivo
a proactivo.** 25 tests en verde. Detalle en `Clases/11-aviso-programado/REVISION.md`.

**Lo que funcionó**

- El para qué en el chat, con tabla antes/después, y él repitiéndolo antes del primer
  paso. Esta vez sí sabía para qué era cada cosa.
- La trampa de la ruta relativa (`cd Asistente` + `node aviso.js`) la entendió en el
  momento y la explicó bien.
- Pasos numerados con líneas concretas para copiar ("líneas 25, 27 y 61 de
  asistente.js").

**Lo que hay que mirar**

- Sigue pisando código al editar (borró `cantidadVencidas`) y mezclando terminal con JS
  (`msg * aviso` suelto).
- La razón de pasar `hoy` por parámetro (testabilidad) **no la retuvo** de la Clase 9.
- Sigue diciendo "listo" sin correr; ahora pregunta "¿qué tengo que correr?" — darle el
  comando exacto en cada paso.

---
## 2026-12-09 — Sesión 19: Clase 10 (limpieza 2) cerrada en una sesión

**Qué pasó**

Malinterpretó la opción "que corra solo" como "solo las vencidas"; se le aclaró. Eligió la
limpieza. El template del renglón, copiado en cuatro funciones, pasó a `renglon(t, i)`.
Con eso, mostrar la prioridad fue **un cambio** que apareció en todos los comandos.
Detalle en `Clases/10-limpieza-2/REVISION.md`. 23 tests en verde.

**Lo más importante**

Al final: *"Honestamente no entendí por qué hicimos este ejercicio."* Hizo toda la clase
sin el para qué. Con una tabla antes/después usando su propio cambio de la prioridad lo
entendió y lo dijo bien: *"en vez de agregar en cada función todo el renglón, solo lo
cambio en la función renglon"*. **El para qué tiene que ir en el chat, concreto, y él lo
tiene que repetir antes del primer paso.** No alcanza con la `EXPLICACION.md`.

**Lo que funcionó**

El formato de pasos numerados (pedido en la 18) sigue andando bien: la clase salió sin
trabas grandes. Parámetros: contestó bien la repregunta.

**Error de Claude:** le di un número de línea que se había corrido al insertar código
arriba, y copió la línea equivocada. Dar el texto a buscar con `Ctrl + F`, no números,
cuando el archivo está cambiando.

---
## 2026-12-01 — Sesión 18: Clase 9 cerrada

**Qué pasó**

Ejercicio de parámetros (por fin salió, con un error que mostró la confusión de fondo) y
después 9.E (`ordenar`), 9.F (`vencidas`), 9.G (`prioridad`) y las preguntas de cierre.
**Clase 9 cerrada, 23 tests en verde.** Comandos: agregar (con fecha y prioridad),
listar, eliminar, completar, editar, pendientes, ordenar, vencidas, prioridad. Detalle en
`Clases/09-fechas/REVISION.md`.

**Lo más importante de la sesión: un reclamo de él sobre el método.**

> "Explicame que cambiar, vos me tenés que explicar las cosas paso por paso, no me tires
> más enunciados y esperes que de la nada escriba código."

Tiene razón: los "hacé X con Y" o "copiá el ejemplo de la Referencia" lo dejaban frente a
la hoja en blanco. Desde ahí se pasó a **instrucciones numeradas, una acción concreta por
número** ("Cambio 1: borrá `lista` y escribí `tareas`"; "Paso 4: adentro, antes del
console.log, un renglón que..."), con tablas para armar expresiones por partes. Así
salieron 9.E, 9.F y 9.G sin trabas grandes. **Es el formato a seguir.**

**Lo que hay que mirar**

- "Listo" sin correr: siguió pasando (ordenar, agregar con prioridad). Verificar siempre.
- Olvidos de piezas en la cáscara: `guardar`, `hoy`, la rama entera de `prioridad`.
- El 9.G era "solo" y no lo hizo solo: diseñó bien el plan, pero necesitó los pasos para
  escribirlo. Generar desde cero sigue siendo lo más atrofiado (es el diagnóstico de
  `02-objetivo-y-metodo.md`).
- En las preguntas de cierre contesta lo general pero no lo preciso (filter vs map,
  números de pendientes).

**Lo que salió bien**

Parámetros por fin explicados con sus palabras. Plan del 9.G correcto. Decisiones de
diseño con motivo (sin fecha al principio, vence hoy no está vencida, prioridad solo con
fecha). La condición de tres partes de `vencidas` a la primera.

---
## 2026-11-26 — Sesión 17: Clase 9, cierre del 9.B, 9.C y 9.D

**Qué pasó**

Quería terminar la Clase 9 en el día. Cerró el **9.B** (tests de formato actualizados) y el
**9.C** (`editar` completo, con dos tests; apareció solo en la ayuda). El **9.D** quedó
cerrado: `pendientes` muestra los números correctos gracias a `listarPendientes`. Su test
costó (`27 !== 1` por comparar el `length` de un texto, y después un espacio inicial),
pero terminó en verde: **19 tests**. Detalle en `Clases/09-fechas/REVISION.md`.

**Repaso:** parámetros (`ruta`). Contestó "le llegaría un archivo". Impreciso. Y en la
misma sesión usó `nuevoTexto` en un test: **el concepto no está**. Ejercicio dedicado.

**Lo que hay que mirar**

- **Sesión de muchos "no entendí".** Las formas con `???` le sirvieron menos que otras
  veces. Lo que mejor anduvo: **"copiá el test X y cambiá estos renglones" en una lista
  numerada**, un cambio por mensaje ("primero solo esto"), y decirle la palabra exacta
  cuando ya fallaron dos intentos.
- Métodos sin objeto (`forEach` suelto), recorrer la lista equivocada, imports
  olvidados, cierres de bloque: los mismos patrones de siempre, todos en una sesión.
- Sigue diciendo "listo" sin correr.

**Lo que funcionó**

La tabla `listar` / `pendientes` con los números lado a lado (vio la trampa enseguida) y la
**analogía de la lista del colegio** para el diseño de `listarPendientes`.

---
## 2026-11-24 — Sesión 16: Clase 9 (fechas), 9.A y casi todo 9.B

**Qué pasó**

Eligió **fechas y prioridades**. Se escribieron `Clases/09-fechas/EXPLICACION.md`,
`ENUNCIADO.md` (9.A a 9.G) y `Referencia/09-fechas-filtros-orden.md`.

- **9.A cerrado:** vio en su pantalla que `new Date("2026-12-01").getDate()` da 30 (zona
  horaria), que un `Date` pasado por JSON vuelve como `string`, y que `"2026-2-1" <
  "2026-10-01"` da `false`. Decisión: **la fecha se guarda como texto `AAAA-MM-DD`**.
- **9.B casi cerrado:** `agregarTarea(tareas, texto, fecha)`, la cáscara pasa
  `process.argv[4]`, test nuevo `"Fechas"` que se pone en rojo si se rompe (lo comprobó).
  `tareas.json` ya guarda fechas y las tareas viejas sin fecha conviven bien.
- **Mostrar la fecha en `listar`:** se trabó fuerte con el ternario + template anidado.
  Al final, **lo resolvió solo**: primero escribió solo la condición (imprimía
  `true`/`false`), después le agregó `? "Sin fecha" : t.fecha`. Eligió mostrar "Sin fecha"
  y con eso esquivó el anidado. Quedaron en rojo los 2 tests de formato (esperable):
  actualizarlos es lo primero de la próxima.

**Repaso:** *¿si `archivoTareas` se llamara `ruta`, `guardar` andaría?* Contestó que **no**
("tiene que dirigir a tareas.json"). **Mal.** Pidió la explicación (el valor viaja, el
nombre no). Parámetros: sigue flojo. Repreguntar.

**Lo que hay que mirar (sesión difícil)**

- **Valor de retorno descartado: novena aparición** (`new Date(...)` suelto, y
  `getDate()` sin objeto). Además, `1/12/26` y `1-12-26` como "fechas": no sabía que JS
  no reconoce una fecha por cómo se ve.
- **Rechazó las predicciones:** "no me hagas hacer predicciones, quiero hacer los
  ejercicios". Se respetó. No volver a imponerlas; como mucho, preguntar "¿te sorprendió?"
  después de correr.
- **Empezó a adivinar** al final (`(${t.fecha} dia = "")`). Señal de que se le dio
  demasiado de golpe: un ternario con template string anidado es sintaxis muy enredada.
- **No quiere mirar la Referencia cuando está apurado** y pidió "el blueprint". Se le negó
  la línea. Se le dio una tabla de traducción del ejemplo y, al final, la salida limpia de
  borrar el intento.
- Copió un test viejo para arrancar (bien) pero no lo adaptó: comparaba el mensaje con el
  nombre del test. Con la tabla renglón por renglón lo arregló.
- Sigue diciendo "listo" sin haber corrido lo que se pidió (no rehízo la tarea con fecha).

**Lo que funcionó:** las tablas (las de `process.argv`, `1/12/26` vs `new Date`, y el
renglón por renglón del test), y leer juntos el `+ actual / - expected` del error.

---
## 2026-11-19 — Sesión 15: Clase 8 cerrada

**Qué pasó**

Hizo el 8.C (el mensaje de `cargarTareas` ahora dice el archivo real), el 8.D (mismo
nombre de parámetro en `guardar` y `cargarTareas`), el 8.E (decidió no tocar el guardado
y supo por qué) y contestó las cuatro preguntas. **Clase 8 cerrada.** Catorce tests en
verde. Detalle en `Clases/08-limpieza/REVISION.md`.

**Repaso del arranque:** *¿por qué `completar` y no `comandos[3]`?* "No me acuerdo." Se le
recordó con la tabla de posiciones. Sigue flojo.

**Lo mejor de la sesión:** *"¿`node --test` se pone en rojo si rompés `asistente.js`?
No, porque no tiene tests."* Era la pregunta que había contestado al revés en la Clase 7.

**Lo que hay que mirar**

- **No se acuerda de los términos** ("refactor") aunque los use. Con una pista llega.
- **Las preguntas abstractas lo traban y lo fastidian** ("son medio raras las preguntas").
  Concretas, con un caso de su código, las contesta bien enseguida.
- Vuelve a decir "listo" o "ya lo hice" sin verificar: no había borrado `otro.json`.
  Pedirle la salida sigue siendo necesario.
- **Lo bueno:** las dos decisiones de diseño (8.C y 8.E) las tomó con motivo, y aceptó el
  costo de cada una.

---
## 2026-11-16 — Sesión 14: PC nueva, Clase 8 (limpieza), 8.A y 8.B

**Qué pasó**

Primera sesión en la PC nueva (`C:\dev\Aprendiendo-programacion`, Node v26.13.1). Todo
anduvo sin instalar nada: catorce tests en verde y Live Server. `tareas.json` no viaja
con el repo (está en `.gitignore`), así que en esta PC la terminal arrancó vacía.

Para la Clase 8 eligió **la opción 3, limpieza**, aunque la recomendación era fechas.
Se escribieron `EXPLICACION.md` y `ENUNCIADO.md` (8.A a 8.E). Cerró **8.A** (formato) y
**8.B** (los comandos en una lista y el mensaje armado con `join`). El 8.C quedó
empezado. Detalle en `Clases/08-limpieza/REVISION.md`.

**La repregunta de la Clase 7**

*¿Por qué la web no necesita guardar entre clic y clic?* Volvió a contestar
`localStorage`. Se le propuso el experimento de borrar la clave en DevTools y no lo hizo.
Sí contestó bien que la línea 16 de `web.js` se ejecuta una sola vez. Pidió la
explicación, se le dio con una tabla terminal/página, y la repitió bien con sus
palabras. Pasa a casi firme; repreguntar en unas semanas.

**Lo que hay que mirar**

- **Dijo "anda todo" sin haber probado la terminal.** Cuando se le preguntó, dijo la
  verdad. A partir de ahora, **pedirle que pegue la salida**.
- **Frustración dos veces:** "decime cómo querés que lo haga, no entiendo nada ya" y "no,
  explicámelo". En los dos casos la causa fue que Claude le daba vueltas con preguntas en
  vez de ir al grano. Lo que destrabó: **la tabla de posiciones** y la explicación
  directa. Cuando ya hizo dos intentos, explicar el concepto y dejarle el código a él.
- **Rutas relativas:** sigue contando mal los `../` (como en la Clase 5).
- Escribió un `import` "porque sí".

**Lo que funcionó**

El experimento de renombrar `eliminar` a `borrar`: el mensaje se contradijo en pantalla
y no hizo falta argumentar nada.

---
## 2026-11-09 — Sesión 13: Clase 7 cerrada (Tailwind + preguntas)

**Qué pasó**

Hizo el 7.F y contestó las cuatro preguntas. **Clase 7 cerrada.** El asistente tiene una
interfaz web con diseño propio, y comparte toda la lógica con la versión de terminal.
Catorce tests en verde.

El diseño lo hizo solo y con soltura — Tailwind es su terreno, como se esperaba. Lo que
costó fue **dónde** van las clases: `className` como función y con varios argumentos
(es propiedad y recibe un solo texto), y después apuntando al contenedor en vez de al
elemento de cada tarea.

**Las dos preguntas que salieron mal, y hay que repreguntar**

- **Por qué la web no necesita guardar entre clic y clic.** Contestó `localStorage`, pero
  el punto era otro: **la página queda viva**, así que la lista en memoria sobrevive. El
  `localStorage` es solo para el F5. Es el cambio de mentalidad más grande entre las dos
  interfaces y no lo tiene firme.
- **Qué cubren sus tests de la versión web.** Dijo "la interacción del usuario y la
  escritura de la lista" — **exactamente lo contrario**. Los tests cubren las reglas;
  `web.js` no tiene ni uno. Se le mostró con una tabla y se conectó con el bug de orden
  del `guardarEnNavegador`, que ningún test detectó.

**Lo que sí quedó firme**

Por qué `logica.js` corre en los dos lados y `almacenamiento.js` no (llegó con una pista),
y que una regla en la lógica se cambia en un solo lugar (eso lo había comprobado en vivo).

---

## 2026-11-02 — Sesión 12: Clase 7, pasos 7.C y 7.D cerrados

**Qué pasó**

Cerró el 7.C (mostrar el mensaje que devuelve la lógica + su test) y el **7.D entero**:
cada tarea tiene ahora su `div` con dos botones, `Eliminar` y `Completar`, con sus
eventos. **El asistente ya se usa completo con el mouse.** Catorce tests en verde.
Arrancó el 7.E (`localStorage`): escribió `guardarEnNavegador`, falta llamarla y cargar.

**Cerró también el 7.E**: `localStorage` andando, las tareas sobreviven al recargar y
la página arranca vacía la primera vez. Falta solo Tailwind (7.F).

**Dos cosas de esta sesión que valen más que el código:**

1. **El autocompletado le metió código que no entendía** (`lista.length = 0`,
   `push(...JSON.parse(...))`). Al preguntarle qué hacían, **dijo la verdad**: creía que
   `length` "revisa si la lista tiene elementos". Se reemplazó por la forma que sí
   entiende. **Regla: preguntarle qué hace toda sintaxis que no se le enseñó.**
2. **El bug de orden en el guardado** — llamaba a `guardarEnNavegador()` antes de la
   función de lógica, así que guardaba el estado anterior. Lo bueno: una de las tres
   ramas estaba bien, y ese contraste hizo el diagnóstico evidente.

También: `if (listaGuardada = null)` con un solo `=`. Hubo que señalárselo dos veces.

Detalle en `Clases/07-interfaz-web/REVISION.md`.

**La distinción fina que salió de una pregunta suya**

Se le preguntó si `listarTareas` quedaba inútil al dejar de usarla la web. Contestó:
*"No, la sigue usando la terminal"*. De ahí: las dos interfaces comparten las **reglas**,
pero no la **presentación**. `listarTareas` es el formato de salida de la terminal; la web
tiene el suyo. Útil para matizar la idea de la Clase 6.

**Lo que está mejorando**

- Escribió el test del texto vacío solo, con los tres pasos bien.
- Hizo preguntas buenas sobre el **por qué**, no solo sobre el cómo (por qué funciona una
  instrucción partida en dos renglones; por qué `divlista` va como contenedor en
  `appendChild`).
- Dedujo solo, con una tabla, la conversión entre la numeración del `forEach` y la del
  usuario.

**Lo que se repite y hay que atacar**

- **El valor de retorno descartado: séptima aparición** (`document.createElement` sin
  guardar). Vale hacer un ejercicio dedicado en `practica/` si vuelve a pasar.
- **Anidado:** metió el bloque del botón de completar adentro del listener de eliminar.
- **Cierres de bloque** (`)}` en vez de `})`, comas sueltas, cierres faltantes): sigue
  siendo su error estructural más frecuente. Conviene insistirle con
  `Shift + Alt + F` para formatear y ver la estructura.
- **Tiende a escribir a mano lo que el código ya produce** (quiso hardcodear el mensaje de
  error en la cáscara). Recordarle: el mensaje sale de un solo lugar.

**Lo que mejor funciona para destrabarlo (confirmado otra vez)**

Tablas comparativas (las dos numeraciones), señalarle que algo ya lo escribió él **con
archivo y línea**, y la forma genérica con el hueco marcado cuando junta varias
instrucciones en una.

---

## 2026-10-28 — Sesión 11: Clase 7 (interfaz web), 7.A a 7.C

**Qué pasó**

Eligió la interfaz web entre las tres opciones. Hizo **7.A** (partir `funciones.js` en
`logica.js` + `almacenamiento.js`), **7.B** (la página mostrando tareas con la misma
`listarTareas` de la terminal) y casi todo **7.C** (agregar desde un input). Trece tests
en verde.

Detalle en `Clases/07-interfaz-web/REVISION.md`.

**Lo que esta clase demostró**

La apuesta de la Clase 6 se pagó: **la misma función de lógica corriendo en la terminal y
en el navegador, sin un cambio.** Y el error de CORS con `node:fs` le mostró en vivo por
qué `logica.js` tenía que quedar sin imports.

**La conversación que más valió**

Puso la validación de "tarea vacía" en la cáscara (`web.js`). Se le mostró, corriendo la
terminal, que seguía agregando tareas con `undefined`: **dos comportamientos según la
interfaz**. La movió a la lógica. Y descubrió que `texto === ""` no alcanzaba, porque la
terminal manda `undefined` y el navegador `""`.

Ese patrón — **mostrarle la consecuencia corriendo la otra interfaz, en vez de
argumentar** — funcionó mejor que cualquier explicación.

**Lo que mejoró de forma visible**

- Escribió el patrón completo del evento (leer / llamar / redibujar / limpiar) **de una,
  sin ayuda**.
- Eligió bien dónde poner el `<br>` y justificó por qué.
- Escribió un test que no se le pidió, cubriendo una rama sin probar.
- Usó `return` para salir temprano de una función, correctamente.

**Lo que sigue apareciendo**

- Definir una función y no llamarla.
- El valor de retorno descartado (ahora con `replaceAll` y con `agregarTarea`).
- Ids que no coinciden entre el HTML y el JS (error silencioso: `null`).

**Un error mío:** le anticipé que un cambio iba a romper un test y no rompió ninguno.
**Verificar antes de anticipar.**

---

## 2026-10-23 — Sesión 10: Clase 6 casi cerrada

**Qué pasó**

Pidió terminar la Clase 6 en el día y faltó poco. Hizo **`eliminarTarea`**,
**`listarTareas`** (con `map` y `join`) y **cuatro de los cinco tests del 6.E**.
Doce tests en verde. El último lo escribió solo, comparando el texto completo. Quedan las
preguntas de cierre.

`asistente.js` quedó como cáscara pura: las cuatro ramas son llamar / guardar / imprimir.
Toda la lógica está en `funciones.js` y ninguna función de ahí sabe que existe una
terminal. **El objetivo de la clase está cumplido.**

Detalle completo en `Clases/06-separar-logica/REVISION.md`.

**Un error mío que vale anotar**

Dijo tres veces que había cambiado la rama de `eliminar` y yo le respondí que el archivo
no había cambiado, leyendo solo el rango de líneas donde esperaba el cambio. En realidad
había **agregado una rama nueva más abajo**, duplicando la condición. Tenía razón él.
**Leer el archivo completo antes de afirmar que algo no cambió.**

**Lo que vuelve a aparecer y conviene atacar de frente**

- **Tests falsos positivos.** Escribió dos: uno comprobando `lista.length` en una función
  que no toca la lista, y otro donde los dos lados eran `undefined`
  (`lista[1].completada` contra `true.hecha`). **Preguntarle siempre: "si rompo la
  función, ¿este test se pone en rojo?"**
- **Acceso a datos de un objeto** (`lista[0].hecha`): le costó tres intentos. La
  distinción que no tiene firme: un nombre después de un punto es una propiedad; el mismo
  nombre suelto es una variable.
- **El valor de retorno descartado**, otra vez (el `map` sin `return`).
- **Todo lo que viene de la terminal es texto** (pasó `argv[3]` en vez de `n`). Segunda
  vez en dos clases.

**Lo que funcionó**

- La receta de la hoja en blanco (cáscara → pegar → lista de qué borrar), cuatro veces.
- Hacerlo imprimir el valor que no entiende, dos veces.
- Darle los tests en tabla (armar / llamar / comprobar): escribió tres casi sin ayuda.

---

## 2026-10-14/15 — Sesiones 8 y 9: Clase 6 (separar lógica de entrada/salida), a mitad

**Qué pasó**

Arrancó la Clase 6. Hechos **6.A** (`agregarTarea`), **6.B** (su primer test de lógica) y
**6.C** (`completarTarea`, con la validación adentro). Siete tests en verde. Faltan
`eliminarTarea`, `listarTareas` y los tests del 6.E.

**El pedido más importante del repo hasta ahora**

A mitad de la sesión 8 dijo, textual:

> *"No entiendo que estoy haciendo directamente. Hagamos una cosa, plantea toda la clase,
> para explicarme, ayudarme ir haciendome una idea de lo que voy haciendo (...) porque
> estoy todo el tiempo preguntandote, vos corrigiendo y es medio robotico todo"*

**Tenía razón.** La regla de "un paso por mensaje" (sesión 7) evitó que se bloqueara, pero
al no tener el panorama los pasos se volvieron movimientos a ciegas: ejecutaba sin
entender, que es justo lo que el repo existe para evitar.

Se escribió **`Clases/06-separar-logica/EXPLICACION.md`**: el problema concreto, las tres
partes de un programa, cómo queda cada rama, la tabla de las cuatro funciones, qué compra
cada paso, y los tres pasos fijos de todo test (armar, llamar, comprobar).

**Las dos reglas juntas, que es la calibración actual:**

1. **Primero el mapa** (un `EXPLICACION.md` por clase, que lea antes de arrancar).
2. **Después un paso corto por mensaje**, recordándole dónde está en ese mapa.

**Lo que funcionó para destrabarlo**

- **Hacerlo imprimir lo que no entiende.** Dijo *"no entiendo nada de lo que estoy
  haciendo (...) no sé cómo escribirlo"* frente a un `assert` sobre `mensaje`. Se le pidió
  cambiar el assert por un `console.log(mensaje)`: vio `Se agrego una nueva tarea` en
  pantalla y la comprobación se volvió obvia. **Cuando no entiende qué contiene algo,
  imprimirlo antes de seguir explicando.**
- **La receta de copiar y después quitar.** Frente a la hoja en blanco (*"Aca es donde no
  se ni donde empezar, ni que escribir"*), funcionó: cáscara vacía → pegar la rama de
  `asistente.js` tal cual → lista numerada de qué borrar. Dos veces, 6.A y 6.C.

**Bugs suyos que vale registrar**

- Envolvió la llamada en `push`: `tareas.push(agregarTarea(tareas, ...))`, metiendo el
  mensaje como tarea.
- Definió `const lista = agregarTarea(lista, ...)`: la constante usándose a sí misma.
- Comparó la lista contra el mensaje en un `assert`, y `deepEqualequal` otra vez.
- Cambió el texto del mensaje de error (`"Numero invalido"`), rompiendo la regla de que un
  refactor no cambia el comportamiento.
- **Pasó `process.argv[3]` en vez de `n`** a `completarTarea`: la validación rechazaba
  todo porque `Number.isInteger("1")` es `false`. Lección de la Clase 3 de vuelta.

---

## 2026-10-08 — Sesión 7: cierre de la Clase 5

**Qué pasó**

Cerró la Clase 5. Hizo 5.D (ver que un test no puede tocar datos reales) y 5.E (pasarle
la ruta por parámetro a `guardar` y `cargarTareas` para poder testearlas). **Seis tests en
verde.** `funciones.js` quedó sin ninguna mención a `tareas.json`.

Detalle en `Clases/05-tests/REVISION.md`.

**Lo más importante de esta sesión: cómo pedirle las cosas**

A mitad de camino dijo, textual:

> *"No se que queres que haga ni como, deja de darme enunciados larguisimos que no se hacer"*

**Tenía razón.** Le había dado un bloque con tres pasos, una pista y una advertencia, todo
junto. A partir de ahí se pasó a **un paso corto por mensaje**, esperando su respuesta
antes del siguiente — y el resto de la clase salió sin fricción.

Regla: **una acción verificable por mensaje.** Los enunciados largos van al `.md` de la
clase, nunca al chat. Si hay varios datos, tabla. Guardado también en memoria.

**Lo que funcionó para destrabarlo**

- **La escena concreta** en vez de la pregunta abstracta: *"tenés cinco tareas reales ahí;
  corrés los tests; ¿qué queda en el archivo?"*. Con la pregunta general no llegaba.
- Señalarle que algo ya lo había escrito él en otro archivo (`asistente.js` línea 11,
  `const tareas = cargarTareas(...)`) cuando preguntó cómo guardar un valor devuelto.

**Lo que hay que vigilar**

- **Usó un valor por defecto sin saber qué hacía** (`archivo = archivoTareas`). Al
  preguntarle, contestó mal. Cuando aparezca sintaxis que no se le enseñó, **preguntarle
  qué hace antes de seguir** — puede venir del editor.
- Dijo que los tests prueban "que los comandos funcionan". **Ninguno de sus comandos tiene
  test.** Repreguntar.
- Sigue apareciendo la llamada sin agarrar el resultado.

**Cambios en el repo**

- `Asistente/funciones.js`: `guardar` y `cargarTareas` reciben la ruta (lo escribió él).
- `Clases/05-tests/practica/archivos.test.js` y `tareas-de-prueba.json`: nuevos.
- `Clases/05-tests/REVISION.md`: cierre.

---

## 2026-10-07 — Sesión 6: Clase 5 (tests), pasos 5.A a 5.C

**Qué pasó**

Eligió tests por sobre fechas y prioridades. Hizo tres pasos:

- **5.A:** tests a mano con `if` y `console.log` sobre `estaEnRango`.
- **5.B:** sacó la repetición a una función propia de comprobación.
- **5.C:** los mismos cinco casos con `node:test` y `assert`. **Cinco en verde con
  `node --test`.** Rompió la función a propósito y vio cuál se ponía en rojo.

Faltan 5.D y 5.E. Detalle en `Clases/05-tests/REVISION.md`.

**El momento que más enseñó**

Escribió un test que comparaba `true === true` sin llamar nunca a la función: **pasaba
siempre**. Se le explicó que un test así es peor que no tener test, y quedó la regla:
*obtenido sale de ejecutar; esperado lo escribís vos*.

**Patrones que se repiten y hay que tener presentes**

1. **Copia la forma genérica de la Referencia literal**, sin sustituir los marcadores
   (dejó `assert.equal(obtenido, esperado)` tal cual). Cuando se le da una forma genérica,
   **decirle explícitamente qué va en cada hueco en su caso.**
2. **Llaves y dónde cierra un bloque** sigue siendo su error estructural más frecuente
   (esta vez todo el archivo quedó adentro de la función).
3. **Orden de los argumentos**: agregó un parámetro primero en la definición y último en
   las llamadas. Conviene mostrarle definición y llamada alineadas una debajo de la otra:
   eso lo destrabó al toque.
4. Las instrucciones en lista corta ("escribí los otros cuatro, con nombres que digan qué
   caso cubre") **no le alcanzan**: pidió explícitamente qué hacer. **Darle la tabla de
   casos** (entrada → esperado → qué debería decir el nombre) lo destrabó enseguida.

**Cambios en el repo**

- `Clases/05-tests/`: enunciado, práctica (`a-mano.js`, `rango.test.js`) y revisión parcial.
- `Referencia/06-tests.md`: **nuevo**.

---

## 2026-09-28 — Sesión 5: Clase 4 (funciones), y el aviso más importante hasta ahora

**Qué pasó**

Hizo la **Clase 4 entera**: refactorizó el asistente con tres funciones y lo separó en
dos archivos. El programa quedó haciendo exactamente lo mismo, pero `asistente.js` pasó
a leerse como un índice. Las cuatro preguntas de cierre, bien.

Pero lo importante de esta sesión es otra cosa.

**El aviso: "estoy adivinando"**

A mitad del refactor dijo, textual:

> *"No estoy entendiendo las functions sinceramente, no las comprendo, no entiendo la
> logica detras de las mismas, estoy adivinando que hacer, mucho me lo resuelve el
> autocompletar."*

**Esto es exactamente lo que el repo existe para evitar.** Lo que se hizo, y que es la
receta a repetir:

1. **Frenar el refactor.** El archivo de 70 líneas era demasiado grande para aprender el
   concepto de cero.
2. **Pedirle apagar el autocompletar de Copilot** para este repo.
3. **Bajar a `practica/` con ejercicios mínimos de otro dominio** — cinco ejercicios de
   tres líneas, sin tareas ni archivos ni comandos, solo funciones
   (`Clases/04-funciones/EJERCICIOS-FUNCIONES.md`).
4. **Volver al proyecto real después.**

Funcionó: después de los cinco ejercicios pudo escribir y usar sus funciones en el
asistente. **Cuando un concepto no entra, esta es la salida, no explicarlo otra vez más
despacio.**

**Lo que hay que vigilar**

- **El valor de retorno descartado le pasó por tercera vez** (`JSON.stringify` suelto en
  la Clase 2, dos veces; `cargarTareas()` sin `const tareas =` acá). Repreguntarlo.
- **Anidar sigue siendo el punto débil.** Metió el `return` adentro del `if`.
- **Tercera conversación sobre nombres** (`lista` para una ruta, `n1`/`tareas1` para
  parámetros). La regla que se le dio: un buen nombre contesta "¿qué es esta cosa?".
- **Probar en una copia limpia del scratchpad es indispensable**: en el 4.B reintrodujo
  el bug del 2.E y en su máquina no se veía, porque su `tareas.json` ya existe.

**Cambios en el repo**

- `Clases/04-funciones/`: enunciado, ejercicios, práctica (5 archivos suyos) y revisión.
- `Referencia/05-funciones.md`: **nuevo**, con la parte **2.bis "Cómo se piensa una
  función (la receta)"** agregada a pedido suyo.
- `Asistente/funciones.js`: **nuevo** (lo escribió él).

---

## 2026-09-25 — Sesión 4: Clase 2 terminada y Clase 3 completa

**Qué pasó**

Sesión larga y productiva. Terminó el 2.C (descubrió que `texto.length` daba 23 y
`lista.length` 3), hizo 2.D y 2.E, **contestó las cuatro preguntas de la Clase 2**,
creó su `.gitignore` y **commiteó y pusheó él mismo por primera vez** (`74f64a9`).

Después hizo la **Clase 3 entera**: `eliminar`, validación, objetos `{texto, hecha}` y
`completar`. Cuatro comandos andando. Detalle en
`Clases/03-completar-y-borrar/REVISION.md`.

**Lo más importante para próximas sesiones**

1. **Anidar `if` es su punto débil actual.** Tropezó tres veces en la misma sesión
   poniendo la condición del detalle al lado de la del comando. Dijo *"es algo que nunca
   me explicaste"* y tenía razón. Se agregó la sección al Referencia 01. Cuando algo
   tenga dos niveles de decisión, **mapearle explícitamente qué va en cada nivel**.
2. **No ofrecerle cortar la sesión.** Dijo textual: *"no voy a dejar nada hasta que yo
   te diga"*. Si se marea, simplificar (una cosa por vez, menos texto), nunca sugerir parar.
3. **Cuando se marea, el problema suele ser que le tiré tres cosas juntas.** La salida
   que funciona: recordarle en una línea dónde está, qué ya logró, y darle **un** paso.
4. **Probar su código en una copia aislada del scratchpad** (copiando `asistente.js`,
   `tareas.json` y `package.json`) para no tocar sus datos y poder mostrarle la tabla de
   qué pasa con cada caso. Eso lo destrabó varias veces.
5. **Pedirle que prediga antes de correr** sigue siendo lo que mejor funciona.

**Cambios en el repo**

- `Clases/03-completar-y-borrar/`: enunciado, práctica y revisión. **Nuevos.**
- `Referencia/04-numeros-y-listas.md`: **nuevo** (texto vs número, `NaN`, `splice`,
  objetos, meter un objeto en una lista, ternario).
- `Referencia/01-js-lo-minimo.md`: sección nueva **"Decidir adentro de una decisión"**.
- `Clases/02-recordar-tareas/REVISION.md`: cierre.
- `.gitignore`: lo creó él. `Asistente/tareas.json` no se sube.

---

## 2026-09-14 — Sesión 3: cierre de Clase 1, diseño de la persistencia, arranque de Clase 2

**Qué pasó**

Volvió después de una semana. Había dejado `const tareas = []` creado.

- **Cerró la Clase 1.** Hizo el `push` y descubrió solo que la tarea no sobrevive entre
  corridas (la pregunta bisagra). Después **diseñó la persistencia en palabras**, sin
  código: cargar al empezar, operar, guardar la lista entera al terminar.
- **Arrancó la Clase 2** (`Clases/02-recordar-tareas/`). Hizo 2.A y 2.B, descubrió que
  `writeFileSync` sobreescribe. Quedó a mitad del 2.C. Se fue a cenar.

Detalle en los `REVISION.md` de Clase 1 (cierre) y Clase 2 (parcial).

**Lo que se aprendió sobre cómo enseñarle**

- **El diseño en palabras funciona muy bien.** Con escenarios concretos para simular
  ("ayer guardaste 'pagar la luz', hoy corrés agregar...") llegó solo al diseño completo.
  Usar esto antes de cada paso grande.
- **Hacerlo verificar corriendo en vez de corregirle** sigue siendo lo mejor: la
  posición 3, las comillas, la sobreescritura — todo lo encontró mirando la salida.
- **Tiende a adelantarse y juntar pasos.** No frenarlo en seco, pero cuando eso lo
  confunde, volver a "una cosa por vez" y explicar por qué.
- **La confusión terminal vs archivo volvió** (escribió `import` en PowerShell).
  No está firme. Si vuelve a pasar, repasar la tabla de los dos lugares.
- **Los enunciados tienen que ser más literales.** Dos veces el problema fue una frase
  ambigua mía ("en la primera línea", "a mano"). Escribir qué archivo, qué se corre y
  qué debería verse.

**Cambios en el repo**

- `Clases/02-recordar-tareas/ENUNCIADO.md` y `practica/`: **nuevos**.
- `Referencia/03-archivos-y-json.md`: **nuevo**. Para qué sirve, `import`, `fs`,
  escribir/leer/existsSync, rutas relativas, JSON (parte 4, bloqueada hasta el 2.C).
- `Clases/01-primer-programa/REVISION.md`: cierre. `Clases/02-recordar-tareas/REVISION.md`: parcial.

---

## 2026-09-06/07 — Sesión 2: la visión Jarvis y el primer código propio

**Qué pasó**

Arrancó contando **qué asistente quiere**: un Jarvis. Que le recuerde cosas, le diga
qué tareas tiene, le organice los repos y ponga agentes de Claude a trabajar en código
automáticamente. Quedó registrado en `04-proyecto-asistente.md`, junto con la división
que ahora ordena el proyecto: **reactivo → proactivo → autónomo**, y la advertencia de
no saltar a lo espectacular antes de tener estado, errores y permisos.

Después, la primera sesión de código real. **Escribió su primer programa.**

**Lo que hizo**

- Cerró **1.A** (`npm init -y`, `"type": "module"`, archivo que imprime).
- Cerró **1.B**: buscó `process.argv` en Google como decía el enunciado, imprimió la
  lista completa, y **entendió por qué su palabra cae en la posición 2**.
- Cerró **1.C.1 y 1.C.2**: cadena `if / else if / else` con los cuatro casos cubiertos.
- Queda **1.C.3** (guardar y listar tareas de verdad).

Detalle completo en `Clases/01-primer-programa/REVISION.md`.

**Lo que se aprendió sobre cómo enseñarle** ← lo más importante de esta entrada

A mitad de sesión dijo, textual: *"no entiendo qué es lo que querés que logre hacer, no
sé por qué usamos eso de node Asistente/asistente.js, no entiendo para qué sirve, no
entiendo por qué usamos process.argv (...) no sé correr cosas en consolas"*.

**El error fue mío: arranqué explicando por la mitad.** Di por sabido qué es una
terminal, qué es Node, y por qué un programa de consola necesita `argv`. Él nunca lo
había visto. La frustración no vino del ejercicio: vino de no tener el piso.

Se escribió `Referencia/02-la-terminal-y-node.md` con todo eso desde cero. **Antes de
introducir cualquier herramienta nueva, explicar primero por qué existe y qué problema
resuelve.** El "para qué sirve" va antes que el "cómo se usa", siempre.

También apareció, textual: *"no me quiero empezar a frustrar, pero me enoja no tener ni
idea de lo que quiero hacer"*. Sirvió nombrarlo: esa es exactamente la parte atrofiada
que vinimos a entrenar, y que le moleste significa que la está usando. **No minimizar
la frustración ni consolar de más: explicarle qué músculo le duele y por qué.**

Y funcionó separar, cada vez que se trababa: *¿es que no sabés qué querés que pase, o
que no sabés cómo se escribe?* Hacia el final él mismo llegó a decir la lógica correcta
en palabras antes de saber escribirla. Ahí la traba ya era solo sintaxis → `Referencia/`.

**Cambios en el repo**

- `04-proyecto-asistente.md`: la visión Jarvis, los tres escalones, las etapas 9–11.
- `Referencia/02-la-terminal-y-node.md`: **nuevo**. Terminal, Node, `node archivo.js`,
  por qué consola y no web, y por qué existe `process.argv`. Es el piso.
- `Referencia/01-js-lo-minimo.md`: sección nueva **"Comparar y combinar condiciones"**
  (`&&`, `||`, `!`, el `||` como valor por defecto, y `??`). Creía que `||` era "and".
- `Clases/01-primer-programa/REVISION.md`: **nuevo**.

---


## 2026-09-03 — Sesión 1 (cont.): estructura del repo

**Qué pasó**

Beltrán aclaró algo importante: **la sintaxis le cuesta mucho, se la olvida, está casi
de cero con eso.** Confirmó que el objetivo y el método le parecen correctos.

De ahí salieron dos cosas:

- **Enmienda al método** (al final de `02-objetivo-y-metodo.md`): la sintaxis no es lo
  atrofiado, así que Claude sí puede dar material de consulta. Nace `Referencia/`.
  La línea: forma genérica del idioma sí, solución a su problema no.
- **Recalibración:** tareas partidas en pasos chicos con "listo cuando" verificable.
  La Tarea 1 original se reescribió como Clase 1 en tres pasos (1.A, 1.B, 1.C).

A pedido suyo se estructuró el repo entero: `Referencia/`, `Clases/`, `Asistente/`,
más un `README.md` con el mapa. Criterio: separar lo que escribe Claude (contexto,
enunciados, chuletas, revisiones) de lo que escribe él (`practica/` y `Asistente/`).

Se fue antes de empezar a programar. Dejó todo listo para arrancar directo la próxima.

**Estado del código:** sigue sin escribirse una línea. Clase 1 asignada, sin empezar.

---

## 2026-09-03 — Sesión 1: definir el rumbo

**Qué pasó**

Primera sesión. Beltrán se presentó y explicó por qué quiere aprender: siente que
delegando en la IA perdió conocimientos que tenía.

Decisiones tomadas:

- **Lenguaje: JavaScript.** No Python (no sabe nada) ni TS (poco). Se consolida la
  base que ya tiene. Razonamiento completo en `03-nivel-y-stack.md`.
- **Modo profesor: DURO.** Claude nunca escribe el código. Regla en `02-objetivo-y-metodo.md`.
- **Formato: proyecto real** (su asistente personal) en incrementos chicos, con
  chequeo de conceptos en cada paso. Quiere asegurarse de ir aprendiendo, no solo avanzar.
- **Empezamos por consola (Node), no por web.** Razón en `03-nivel-y-stack.md`.
- Se creó esta carpeta `Informacion/` a pedido suyo, para que las sesiones de Claude
  sean continuas.

**Diagnóstico compartido:** lo atrofiado es *generar* y *debuggear*; *leer y revisar*
se conserva. De ahí sale todo el método.

**Estado del código:** todavía no se escribió nada. Tarea 1 asignada, sin entregar.

**Entorno verificado:** Node v25.2.1, npm 11.7.0, git 2.49.0.
