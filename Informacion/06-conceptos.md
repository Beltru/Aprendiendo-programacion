# Conceptos

Registro de lo que ya trabajé. Sirve para que Claude me **repregunte sin aviso**
en sesiones siguientes (repaso espaciado).

Estados: **firme** (lo explico sin mirar) / **flojo** (lo hice pero no lo explico) /
**pendiente** (aún no lo vi).

## Aclaración de partida (2026-09-03)

Beltrán avisó que **la sintaxis de JS le cuesta y está casi de cero**. Toda la tabla
arrancó en "pendiente" por eso, aunque haya hecho páginas web hace un año. No asumir
que algo lo sabe porque "ya lo vio".

| Concepto | Estado | Visto en |
|---|---|---|
| Qué es la terminal y cómo correr un programa — terminal vs archivo | flojo (volvió a confundirlos en sesión 3) | Sesión 2 |
| Qué es Node y qué significa `node archivo.js` | flojo | Sesión 2 |
| Argumentos de línea de comandos (`process.argv`) | **firme** | Clase 1 (paso 1.B) |
| Índice desde 0: por qué su palabra cae en `[2]` | **firme** | Clase 1 (paso 1.B) |
| Dirección del `=`: la derecha entra en la izquierda | flojo | Sesión 2 |
| `if / else if / else`, y el `else` como "todo lo demás" | flojo | Clase 1 (paso 1.C.2) |
| `===` vs `=` | flojo | Clase 1 |
| Llaves `{}` como bloques: contarlas para ubicar un error | flojo | Sesión 2 |
| Errores que gritan vs errores silenciosos | flojo | Sesión 2 |
| `const` vs `let` | flojo | Clase 1 |
| `&&`, `\|\|`, `!` — y `\|\|` como valor por defecto | flojo | Sesión 2 |
| `import` — traer herramientas que no vienen incluidas | flojo | Clase 2 |
| Leer un error de Node: archivo:línea, tipo, ignorar `node:internal` | flojo | Clase 2 |
| `fs.writeFileSync` sobreescribe entero | **firme** (lo descubrió) | Clase 2 (2.A) |
| `fs.readFileSync` devuelve texto, no ejecuta | flojo | Clase 2 (2.C) |
| JSON: lista → texto → lista | **firme** | Clase 2 (2.C) |
| Archivo inexistente la primera vez (`existsSync`) | **firme** | Clase 2 (2.E) |
| Arrays: crear, `push`, `length` | **firme** | Clase 1 (paso 1.C.3) |
| `splice` para sacar un elemento | flojo | Clase 3 (3.A) |
| Anidar `if` dentro de `if` (afuera el comando, adentro el detalle) | flojo (tropezó 3 veces) | Clase 3 |
| Condiciones en positivo, y por qué | flojo | Clase 3 (3.B) |
| Todo lo que llega de la terminal es texto; `Number()` | flojo | Clase 3 (3.B) |
| `NaN`: toda comparación con NaN da false | flojo | Clase 3 (3.B) |
| Objetos: `{ texto, hecha }`, leer y escribir con el punto | flojo | Clase 3 (3.C) |
| Migración de datos: el formato viejo ya guardado | **firme** | Clase 3 (3.C) |
| Ternario `cond ? a : b` dentro de un template string | flojo | Clase 3 (3.D) |
| Cerrar `})`: último que abre, primero que cierra | flojo | Clase 3 |
| Código (`.js`) vs datos (`.json`), y reglas de JSON | flojo | Clase 3 (3.C) |
| Recorrer con `forEach((t, i) => ...)` | **firme** | Clase 3 |
| Template strings con `${}` | **firme** | Clase 1 |
| Objetos: propiedades, leer y escribir | pendiente | Clase 1 |
| Estado en memoria vs estado persistido | **firme** (lo descubrió y diseñó la solución) | Clase 1 (pregunta 2) |

## Ya contestadas (repreguntar sin aviso más adelante)

- **¿Qué objeto global de Node te da lo que escribiste después de `node archivo.js`?**
  → Lo buscó en Google y llegó a `process.argv`. Correcto.
- **Los dos primeros elementos de esa lista, ¿qué son?**
  → El ejecutable de Node y la ruta de su archivo. Llegó solo, comparando la cantidad
  de palabras que tipeó con la cantidad de elementos. Correcto.
- **¿Por qué su palabra cae en la posición 2?**
  → Porque las listas cuentan desde 0 y las posiciones 0 y 1 están siempre ocupadas.
  Se equivocó una vez por sobrecorregir, contó de a uno y llegó. Correcto.
- **¿Para qué sirve usar constantes en vez de comparar contra texto suelto?**
  → Contestó *"capaz que si compara tarda más"*. **Motivo equivocado.** El motivo real
  es que un nombre mal escrito da `ReferenceError` y un texto mal escrito no dice nada.
  Se le explicó. **Repreguntar esto.**

## Preguntas abiertas

- ~~¿Por qué al volver a correr el programa se pierde lo que habías agregado?~~ → **Contestada sola en sesión 3.** Repreguntar: "¿dónde vive la lista mientras corre el programa?"
- ¿Cuál es la diferencia entre `=` y `===`?
- ¿Por qué `const` por defecto y no `let`?
- ¿Qué pasa si escribís mal el nombre de una constante? ¿Y si escribís mal el texto?
- ¿Por qué el `else` sin condición es mejor que agregar una rama por cada palabra?
- ¿En qué posición de `process.argv` cae el texto de una tarea? ¿Y sin comillas?
- ¿Qué hace `writeFileSync` si el archivo ya existe?
- Si leés un archivo con `readFileSync`, ¿qué tipo de cosa te devuelve? ¿Qué cuenta su `length`?
- ¿Por qué hay que cargar las tareas al empezar, y no solo guardar al terminar?
- ¿Por qué la validación va **adentro** de la rama del comando y no al lado?
- ¿Qué pasa si comparás `NaN < 1`? ¿Y `NaN === NaN`?
- ¿Por qué `"2" + 1` da `"21"`?
- Si dos comandos comparten la misma validación, ¿qué problema hay?

## Clase 4 — funciones (sesión 5)

| Concepto | Estado | Visto en |
|---|---|---|
| Los paréntesis son el botón: `saludar` vs `saludar()` | **firme** (lo descubrió solo) | Clase 4 (ej1) |
| Definir una función no la ejecuta | **firme** | Clase 4 (ej1) |
| Parámetro = hueco que se llena al llamar | flojo | Clase 4 (ej2) |
| Los nombres de los parámetros no existen afuera | flojo (se equivocó en el asistente) | Clase 4 (ej5, 4.C) |
| `return` entrega un valor; si no lo agarrás se pierde | flojo (**le pasó 3 veces**) | Clase 4 (ej3) |
| Devolver una condición sin `if` adentro | **firme** | Clase 4 (ej4) |
| Acción (sin `return`) vs respuesta (con `return`) | flojo | Clase 4 (pregunta 1) |
| Scope: lo de adentro muere adentro | **firme** | Clase 4 (ej5) |
| Error de borde (`<` vs `<=`) | flojo | Clase 4 (ej5) |
| `export` / `import { }` con `./` y `.js` | flojo | Clase 4 (4.E) |
| Cada archivo es un mundo: los `import` no se heredan | flojo | Clase 4 (4.E) |
| Intención vs mecanismo: para qué sirve nombrar | flojo | Clase 4 (pregunta 3) |
| Refactorizar: cambiar cómo, no qué; probar después de cada paso | flojo | Clase 4 |
| Elegir nombres que digan qué es la cosa | flojo (**3ª conversación**) | Clases 3 y 4 |

## Más preguntas para repreguntar

- ¿Qué diferencia hay entre `cargarTareas` y `cargarTareas()`?
- Si una función tiene `return` y la llamás sin guardar el resultado, ¿qué pasa?
- ¿Por qué `estaEnRango(numero, cantidad)` en la llamada da `ReferenceError`?
- ¿Por qué `funciones.js` necesita su propio `import fs` si `asistente.js` ya lo tenía?
- ¿Por qué `guardar` no lleva `return` y `estaEnRango` sí?

## Clase 5 — tests (sesión 6)

| Concepto | Estado | Visto en |
|---|---|---|
| Un test es código que comprueba código | flojo | Clase 5 (5.A) |
| `obtenido` se ejecuta, `esperado` se escribe a mano | flojo (**error grave en 5.A**) | Clase 5 (5.A) |
| Un test que pasa siempre es peor que no tener test | flojo | Clase 5 (5.A) |
| Un mensaje de falla tiene que decir esperado y obtenido | flojo | Clase 5 (5.A) |
| `node:test` + `assert.equal`, correr con `node --test` | flojo | Clase 5 (5.C) |
| Pasar una función como argumento (`() => {}`) | flojo | Clase 5 (5.C) |
| Importar un archivo **lo ejecuta** | flojo | Clase 5 (5.C) |
| Rutas relativas: `./` y contar `../` | flojo (se pasó por uno) | Clase 5 (5.A) |
| Argumentos faltantes → `undefined`, sin error | flojo | Clase 5 (5.B) |
| Regresión: por qué los tests avisan | flojo | Clase 5 (1) |
| Testear los bordes primero | flojo | Clase 5 |
| `assert.deepEqual` para listas y objetos | pendiente | Clase 5 (5.E) |
| Lo difícil de testear suele estar mal diseñado | pendiente | Clase 5 (5.D/5.E) |

## Más preguntas para repreguntar

- ¿Por qué un test que compara `true === true` es inútil?
- ¿Qué pasa si importás un archivo que además de exportar ejecuta cosas?
- ¿Por qué `[1,2] === [1,2]` da `false`?
- ¿Qué te avisa un test que no te avisa probar a mano?

## Clase 5 — cierre (sesión 7)

| Concepto | Estado | Visto en |
|---|---|---|
| Un test nunca puede tocar datos reales | **firme** | Clase 5 (5.D) |
| `assert.deepEqual` vs `equal` para listas y objetos | **firme** (lo explicó solo) | Clase 5 (5.E) |
| Lo difícil de testear está pegado a algo de afuera | flojo (no supo contestarlo) | Clase 5 (5.D) |
| Funciones que calculan vs funciones con efecto | pendiente | Clase 5 (pregunta 3) |
| Un test solo prueba los casos que se te ocurrieron | flojo (creía que probaba los comandos) | Clase 5 (pregunta 2) |
| Valor por defecto en un parámetro (`x = algo`) | flojo (**lo usó sin saber qué hacía**) | Clase 5 (5.E) |
| Un test sin comprobaciones adentro siempre pasa | flojo | Clase 5 (5.E) |

## Más preguntas para repreguntar

- ¿Cuáles de tus comandos tienen tests? (Respuesta: ninguno.)
- ¿Qué hace `archivo = algo` en los paréntesis de una función? ¿Y por qué lo sacamos?
- ¿Por qué `estaEnRango` se testea en una línea y `guardar` no se podía testear?

## Clase 6 — separar lógica de entrada/salida (sesiones 8-9)

| Concepto | Estado | Visto en |
|---|---|---|
| Las tres partes: entrada, lógica, salida | flojo | Clase 6 |
| Una función de lógica devuelve el mensaje en vez de imprimirlo | flojo | Clase 6 (6.A) |
| Los tres pasos de un test: armar, llamar, comprobar | flojo | Clase 6 (6.B) |
| `lista.length` | flojo (**no se acordaba**) | Clase 1 / Clase 6 |
| Todo lo que viene de la terminal es texto (pasó `argv[3]` en vez de `n`) | flojo (**error repetido**) | Clases 3 y 6 |
| Un refactor no cambia el comportamiento (ni los mensajes) | flojo | Clase 6 (6.C) |
| `map` vs `forEach`, y `join` | pendiente | Clase 6 (6.D) |
| Modificar la lista que te pasaron cambia la de afuera | pendiente | Clase 6 (pregunta 3) |

## Más preguntas para repreguntar

- ¿Por qué la lógica no debería imprimir nada?
- ¿Qué tres pasos tiene cualquier test?
- ¿Cómo le preguntás a una lista cuántos elementos tiene?
- ¿Por qué `completar 1` fallaba al pasarle `process.argv[3]`?

## Clase 6 — cierre parcial (sesión 10)

| Concepto | Estado | Visto en |
|---|---|---|
| La lógica devuelve, la cáscara imprime | flojo | Clase 6 |
| `map` devuelve una lista nueva; `forEach` no devuelve nada | flojo | Clase 6 (6.D) |
| `join("\n")` para pegar una lista en un texto | flojo (3 intentos para ubicarlo) | Clase 6 (6.D) |
| `return` solo existe adentro de una función | flojo | Clase 6 (6.D) |
| Acceder a un dato de un objeto en una lista (`lista[0].hecha`) | **flojo (3 intentos)** | Clase 6 (6.E) |
| Un nombre después de un punto es propiedad; suelto es variable | flojo | Clase 6 (6.E) |
| Un test puede pasar sin probar nada (`undefined === undefined`) | **flojo (lo repitió)** | Clases 5 y 6 |
| En una cadena `if/else if`, la primera que coincide gana | flojo (duplicó una rama) | Clase 6 |
| `assert.ok` + `.includes` | pendiente | Clase 6 (6.E) |

## Más preguntas para repreguntar

- **"Si rompo la función, ¿este test se pone en rojo?"** — preguntárselo en cada test.
- ¿Por qué `lista[1].completada` no da error y da `undefined`?
- ¿Qué diferencia hay entre `map` y `forEach`?
- ¿Por qué `return` no se puede usar en `asistente.js` fuera de una función?
- Si hay dos ramas con la misma condición, ¿qué pasa con la segunda?

## Clase 7 — interfaz web (sesión 11)

| Concepto | Estado | Visto en |
|---|---|---|
| Un módulo sin imports sirve en Node y en el navegador | **firme** (lo vio explotar) | Clase 7 (7.A) |
| `node:fs` no existe en el navegador (error de CORS) | **firme** | Clase 7 (7.B) |
| Un import arrastra los imports del archivo importado | flojo | Clase 7 (7.B) |
| `querySelector("#id")` | flojo | Clase 7 (7.B) |
| `textContent` vs `innerHTML` | flojo | Clase 7 (7.B) |
| `addEventListener("click", () => {})` | flojo | Clase 7 (7.C) |
| El patrón: leer entrada → lógica → redibujar → limpiar | flojo (lo escribió solo) | Clase 7 (7.C) |
| Un id mal escrito da `null` en silencio | flojo | Clase 7 (7.C) |
| El `\n` no se ve en HTML; el `<br>` va en la cáscara | **firme** | Clase 7 (7.B) |
| Las reglas del asistente van en la lógica, no en la cáscara | flojo | Clase 7 (7.C) |
| `""` y `undefined` son dos formas distintas de "vacío" | flojo | Clase 7 (7.C) |
| `createElement` / `appendChild` | pendiente | Clase 7 (7.D) |
| `localStorage` | pendiente | Clase 7 (7.E) |

## Más preguntas para repreguntar

- ¿Por qué `logica.js` se puede importar desde el navegador y `almacenamiento.js` no?
- Si una regla está escrita en las dos cáscaras, ¿qué problema hay?
- ¿Por qué `texto === ""` no alcanzaba para la terminal?
- ¿Qué pasa si el `id` del HTML no coincide con el del `querySelector`?

## Clase 7 — sesión 12

| Concepto | Estado | Visto en |
|---|---|---|
| `createElement` → `textContent` → `appendChild` (crear, llenar, colgar) | flojo | Clase 7 (7.D) |
| `appendChild` necesita saber adentro de qué contenedor | flojo | Clase 7 (7.D) |
| Un evento por elemento, creado dentro del `forEach` | flojo | Clase 7 (7.D) |
| Convertir `i` del `forEach` al número del usuario (`i + 1`) | flojo | Clase 7 (7.D) |
| Redibujar todo en vez de parchear | flojo | Clase 7 (7.D) |
| Los saltos de línea no cortan una instrucción en JS | **firme** (preguntó él) | Clase 7 |
| Las reglas se comparten; la presentación es de cada cáscara | **firme** (lo dedujo) | Clase 7 (7.D) |
| El mensaje lo produce la lógica; la cáscara solo lo muestra | flojo | Clase 7 (7.C) |
| `localStorage.setItem` + `JSON.stringify` | flojo | Clase 7 (7.E) |

## Más preguntas para repreguntar

- ¿Por qué `createElement` solo no hace que el elemento aparezca?
- ¿Por qué `i + 1` y no `i - 1`?
- Si `listarTareas` ya no la usa la web, ¿para qué sigue existiendo?
- ¿Por qué el mensaje de error no se escribe a mano en `web.js`?
| `localStorage.getItem` da `null` si no hay nada | **firme** | Clase 7 (7.E) |
| Primero cambiar, después guardar (orden) | flojo (bug de orden) | Clase 7 (7.E) |
| `=` asigna, `===` compara | flojo (**reincidente**, Clase 1) | Clase 7 (7.E) |
| `lista.length = 0` vacía la lista (no la consulta) | flojo (lo usó sin saber) | Clase 7 (7.E) |
| El spread `...` desarma una lista en elementos sueltos | pendiente | Clase 7 (7.E) |

## Clase 7 — cierre (sesión 13)

| Concepto | Estado | Visto en |
|---|---|---|
| Tailwind: clases en el HTML vs `className` desde el JS | flojo | Clase 7 (7.F) |
| `className` es propiedad (`=`) y recibe un solo texto | flojo | Clase 7 (7.F) |
| Contenedor vs elemento repetido (`divlista` vs `div`) | flojo (2 intentos) | Clase 7 (7.F) |
| Un módulo sin dependencias corre en cualquier lado | **firme** | Clase 7 (preg. 1) |
| Una regla en la lógica se cambia en un solo lugar | **firme** | Clase 7 (preg. 2) |
| Una página **queda viva**; un programa de consola muere | flojo (**contestó mal**) | Clase 7 (preg. 3) |
| Qué cubren los tests y qué no | flojo (**contestó al revés**) | Clase 7 (preg. 4) |

## Más preguntas para repreguntar

- ¿Por qué entre un clic y otro la página no necesita guardar nada?
- ¿Cuál de tus archivos no tiene ni un test? ¿Y qué bug se te escapó por eso?
- ¿`className` lleva paréntesis o `=`?

## Clase 8 — limpieza (sesión 14)

| Concepto | Estado | Visto en |
|---|---|---|
| Una página queda viva; la terminal arranca de cero en cada comando | flojo → casi firme (lo dijo bien después de la explicación) | Clase 7 / sesión 14 |
| El formateador cambia más que espacios (`;`, comillas, paréntesis) | flojo | Clase 8 (8.A) |
| `return` no es función: `return(x)` = `return x` | **firme** | Clase 8 (8.A) |
| Lo que no tiene tests se prueba a mano, **siempre** | flojo (**dijo "anda todo" sin probar**) | Clase 8 (8.A) |
| Fuente única: cada dato escrito una sola vez | flojo (lo aplicó y lo volvió a romper en la frase nueva) | Clase 8 (8.B) |
| Lista de constantes + `join(", ")` | flojo | Clase 8 (8.B) |
| Una posición (`lista[3]`) dice dónde está algo, no qué es | flojo (**motivo equivocado al cerrar**) | Clase 8 (8.B) |
| `+` para pegar textos | **firme** (dice que ya lo sabía) | Clase 8 (8.B) |
| Rutas relativas: `./` es "esta carpeta", contar `../` | flojo (**reincidente**, Clase 5) | Clase 8 (8.C) |
| Un `import` sin usar no rompe, pero confunde | flojo | Clase 8 (8.C) |

## Más preguntas para repreguntar

- ¿Por qué `completar` es mejor que `comandos[3]`, si renombrando cambian los dos?
- ¿Qué significa `./` en una ruta? ¿Y `././`?
- Tocaste `asistente.js`. ¿Qué te avisa si lo rompiste?
- ¿El formateador puede cambiar lo que hace el programa? ¿Cómo lo comprobás?

## Clase 8 — cierre (sesión 15)

| Concepto | Estado | Visto en |
|---|---|---|
| Un mensaje escrito a mano puede mentir; usar el dato real | **firme** (lo descubrió leyendo) | Clase 8 (8.C) |
| `+` no agrega espacios entre textos | flojo | Clase 8 (8.C) |
| Elegir entre dos opciones razonables y decir qué se pierde | **firme** (8.C y 8.E) | Clase 8 |
| El parámetro solo existe adentro; se pasa el valor, no el nombre | flojo (**"porque son funciones"**) | Clases 4 y 8 (8.D) |
| Costo vs beneficio: no todo se arregla | **firme** | Clase 8 (8.E) |
| Qué es un refactor | flojo (**no recordaba el término**) | Clase 8 (preg. 1) |
| Qué cubren los tests (`asistente.js` no tiene) | **firme** (por fin) | Clases 7 y 8 (preg. 2) |
| Dato en dos lugares → se contradicen en silencio | **firme** | Clase 8 (preg. 3) |
| Posición (`lista[3]`) vs nombre | flojo (**no se acordó al repreguntar**) | Clase 8 |

## Más preguntas para repreguntar

- ¿Qué es un refactor? (Dárselo con un caso: "si cambiás X y el usuario no nota nada...")
- Si en `asistente.js` la variable se llamara `ruta`, ¿`guardar` seguiría andando? ¿Por qué?
- ¿Por qué no conviene comparar el mensaje para saber si una tarea se completó?

## Clase 9 — fechas (sesión 16)

| Concepto | Estado | Visto en |
|---|---|---|
| `new Date("AAAA-MM-DD")` se lee en hora de Londres (da el día anterior) | flojo (lo vio, se lo explicaron) | Clase 9 (9.A) |
| JSON convierte un `Date` en texto; vuelve como `string` | flojo | Clase 9 (9.A) |
| JS no reconoce una fecha por cómo se ve (`1/12/26` es una división) | flojo (**3 intentos**) | Clase 9 (9.A) |
| Textos se comparan letra por letra → fechas con ceros | flojo | Clase 9 (9.A) |
| Fecha de hoy con `toLocaleDateString("sv-SE")`, en variable | **firme** (lo guardó en variable solo) | Clase 9 (9.A) |
| `typeof` | flojo | Clase 9 (9.A) |
| `process.argv`: `[0]` y `[1]` son Node y la ruta | flojo (**"no recordaba que contaban"**) | Clases 1 y 9 |
| Agregar un parámetro y un dato nuevo al objeto | **firme** | Clase 9 (9.B) |
| Propiedad faltante → `undefined`; `JSON.stringify` no la escribe | flojo | Clase 9 (9.B) |
| Un test nuevo para el dato nuevo, y romper para ver el rojo | flojo (necesitó tabla) | Clase 9 (9.B) |
| Ternario para mostrar algo según si existe | flojo (**lo sacó solo al final**, tras trabarse) | Clase 9 (9.B) |
| Parámetros: se pasa el valor, no el nombre | flojo (**contestó mal otra vez**) | Clases 4, 8, 9 |

## Más preguntas para repreguntar

- ¿Por qué guardamos la fecha como texto y no como `Date`?
- ¿Qué devuelve `new Date("2026-12-01").getDate()` en Argentina, y por qué?
- ¿En qué posición de `process.argv` llega la fecha en `agregar "x" 2026-12-01`?

## Clase 9 — sesión 17

| Concepto | Estado | Visto en |
|---|---|---|
| Actualizar un test de formato copiando el `+ actual` | flojo (necesitó paso a paso) | Clase 9 (9.B) |
| Reutilizar una función parecida (copiar `completarTarea` → `editarTarea`) | **firme** | Clase 9 (9.C) |
| La lógica no lee `process.argv`: recibe por parámetro | flojo | Clase 9 (9.C) |
| Función nueva → sumarla al `import` | flojo (**3 olvidos en una sesión**) | Clase 9 |
| `filter((t) => condición)` | flojo (la línea le salió bien, la rodeó de un `if` de más) | Clase 9 (9.D) |
| Condición (`t.hecha === false`) vs dato de objeto (`hecha: false`) | flojo | Clase 9 (9.D) |
| Una variable de `=>` (`t`) solo existe adentro de esa función | flojo | Clase 9 (9.D) |
| Número que ve el usuario = número que entiende `completar` | flojo (lo vio con tabla) | Clase 9 (9.D) |
| Recorrer la lista completa para conservar los números | flojo (lo destrabó una analogía) | Clase 9 (9.D) |
| Método con objeto adelante (`tareas.forEach`, no `forEach`) | flojo (**reincidente**: `getDate`) | Clase 9 (9.D) |
| `length` de un texto cuenta caracteres | flojo (**`27 !== 1`**) | Clases 2 y 9 |
| Parámetros: se pasa el valor, no el nombre | **flojo, prioridad** (usó `nuevoTexto` en el test) | Clases 4, 8, 9 |

## Más preguntas para repreguntar

- ¿Por qué `pendientes` no puede numerar 1, 2, 3?
- ¿Qué devuelve `filtrarNoHecha` y qué devuelve `listarPendientes`? ¿Qué cuenta el `.length` de cada uno?
- En el test de editar, ¿por qué `nuevoTexto` daba `ReferenceError`?

## Clase 9 — cierre (sesión 18)

| Concepto | Estado | Visto en |
|---|---|---|
| Parámetro: hueco que se llena al llamar, desde afuera | flojo → **mejor** (lo explicó bien tras el ejercicio) | Clase 9 (practica/parametros.js) |
| `sort((a, b) => ...)` con `localeCompare` | flojo (con pasos) | Clase 9 (9.E) |
| `sort` cambia la lista original → hay que guardar | flojo (olvidó el `guardar`) | Clase 9 (9.E) |
| `\|\|` como valor por defecto (`x \|\| ""`) | flojo (lo usó, creía que solo era "or") | Clase 9 (9.E) |
| Varias condiciones con `&&` | **firme** (vencidas a la primera) | Clase 9 (9.F) |
| Pasar `hoy` por parámetro para que el test no dependa del día | **firme** | Clase 9 (9.F, preg. 4) |
| Una fecha mal escrita falla callada | flojo (le pasó con `20265`) | Clase 9 (9.F) |
| Copiar `actual:` del error (no el diff letra por letra) | flojo | Clase 9 (9.F) |
| Comparaciones de texto exactas (`"Alta"` ≠ `"alta"`) | flojo | Clase 9 (9.G) |
| Diseñar un dato nuevo siguiendo el molde de otro | **firme** (plan del 9.G) | Clase 9 (9.G) |
| `filter`: la función devuelve true/false; `map`: el valor nuevo | flojo (contestó por el resultado) | Clase 9 (preg. 2) |

## Más preguntas para repreguntar

- Si `saludar(nombre)` se llama con `saludar(persona)`, ¿qué vale `nombre` adentro?
- ¿Por qué `ordenar` necesita `guardar` y `pendientes` no?
- ¿Qué devuelve `x || ""` si `x` es `undefined`? ¿Y si es `"hola"`?
- ¿Qué devuelve la función que le pasás a `filter`? ¿Y la de `map`?

## Clase 10 — limpieza 2 (sesión 19)

| Concepto | Estado | Visto en |
|---|---|---|
| Código repetido → una función que se llama desde todos lados | **firme** (lo explicó con sus palabras, después de la tabla) | Clase 10 |
| Los tests cuidan un refactor de la lógica (contraste con la cáscara) | **firme** | Clase 10 (preg. 2) |
| Parámetro: vale lo que le pases | **firme** (repregunta bien) | Clases 4, 9, 10 |
| Template con `${}` para armar un texto en una variable | **firme** (`textoPrioridad`, solo) | Clase 10 (10.C) |
| Espacios al concatenar con `+` | flojo (**reincidente**) | Clases 8 y 10 |
| Guardar el archivo antes de probar | flojo | Clase 10 |

## Más preguntas para repreguntar

- Si querés cambiar `[✓]` por `[HECHA]`, ¿dónde lo cambiás? (No supo; respuesta: en `renglon`, una línea.)
- ¿Para qué sirvió juntar el renglón en una función? (Que lo diga sin tabla.)

## Clase 11 — aviso programado (sesión 20)

| Concepto | Estado | Visto en |
|---|---|---|
| Proceso vivo vs tarea programada (recursos) | **firme** | Clase 11 (preg. 1) |
| `filter(...).length` para contar | flojo (copió media condición) | Clase 11 (11.A) |
| Una cáscara más sobre la misma lógica (`aviso.js`) | flojo | Clase 11 (11.B) |
| `execSync`: el comando de terminal va adentro, como texto | flojo (escribió `msg * aviso` en JS) | Clase 11 (11.C) |
| Ruta relativa = desde donde estás parado | **firme** (lo explicó solo con el ENOENT) | Clases 5 y 11 (11.D) |
| Tarea programada de Windows (`schtasks`) | flojo (comando dado por Claude) | Clase 11 (11.E) |
| Compu apagada → hace falta un servidor | **firme** | Clase 11 (preg. 2) |
| Pasar lo de afuera (`hoy`) por parámetro para poder testear | flojo (**no lo retuvo de la Clase 9**) | Clases 5, 9, 11 |

## Más preguntas para repreguntar

- ¿Por qué `armarAviso` recibe `hoy`? (El test: con `new Date()` adentro se rompería solo.)
- ¿Qué hace `execSync`? ¿Por qué `msg * aviso` suelto en JS no funciona?
- ¿Por qué la tarea programada hace `cd /d` antes de correr `node`?

## Clase 12 — la web al día (sesión 21)

| Concepto | Estado | Visto en |
|---|---|---|
| Pasarle a una función lo que pide su firma (`renglon(t, i)`) | flojo (inventó 3 argumentos) | Clase 12 (12.A) |
| `<input type="date">` da `"AAAA-MM-DD"` o `""` | flojo | Clase 12 (12.B) |
| `""` vs `undefined` (otra vez): `"" < hoy` es `true` | flojo → mejor (lo arregló en la lógica con motivo) | Clases 7 y 12 |
| `x \|\| undefined` para normalizar vacíos | flojo | Clase 12 (12.B) |
| Función que devuelve una condición (`estaVencida`) | **firme** | Clases 4 y 12 |
| Regla separada de presentación (`estaVencida` vs `listarVencidas`) | flojo (creía que devolvía "una lista .json") | Clase 12 (preg. 3) |
| `let` porque cambia (`filtro`) | flojo | Clase 12 (12.D) |
| `return` dentro del `forEach` = saltear esa vuelta | flojo (nuevo) | Clase 12 (12.D) |
| Filtrar en la web sin perder los números | **firme** (lo verificó) | Clases 9 y 12 |

## Más preguntas para repreguntar

- ¿Qué hace un `return` adentro de un `forEach`?
- ¿Qué devuelve `listarVencidas` y qué devuelve `estaVencida`? ¿Por qué la web usa la segunda?
- ¿Por qué `filtro` va con `let`?

## Clase 13 — servidor (sesión 22)

| Concepto | Estado | Visto en |
|---|---|---|
| Servidor = programa que queda vivo; `Ctrl + C` lo corta | **firme** | Clase 13 (preg. 1) |
| Cambiar el código no cambia el servidor que ya corre: reiniciar | flojo (lo vio con `EADDRINUSE`) | Clase 13 |
| `createServer((pedido, respuesta) => {...})` + `listen(3000)` | flojo | Clase 13 |
| `setHeader` antes de `end` | flojo | Clase 13 |
| Lo que está dentro de la función del servidor corre en cada pedido | flojo (se le completó) | Clase 13 (preg. 2) |
| `localhost` y puerto | flojo | Clase 13 |
