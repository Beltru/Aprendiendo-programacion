# Revisión — Clase 10 (cerrada)

**Fecha:** 2026-12-09 (sesión 19)
**Estado:** **cerrada.** 10.A a 10.D. **23 tests en verde.**

## Lo que entregó

- **10.A:** `export function renglon(t, i)` arriba de todo en `logica.js`, que devuelve el
  template del renglón.
- **10.B:** las cuatro funciones de listar llaman a `renglon(t, i)`. El template aparece
  una sola vez. Los 23 tests siguieron en verde en todo el refactor.
- **10.C:** `const textoPrioridad = t.prioridad === undefined ? "" : \` Prioridad: ${...}\``
  adentro de `renglon`. Apareció en todos los comandos con **un** cambio. Actualizó el
  test de `listarPorPrioridad`.
- **10.D:** `filtrarNoHecha` se queda ("si la quiero en un futuro está todo armado"),
  pero se sacó su import sin uso de `asistente.js`. La ayuda dice "completar o eliminar o
  editar".

## Lo flojo, y por qué

**1. No entendía para qué era la clase hasta el final.** "Honestamente no entendí por qué
hicimos este ejercicio", después de hacerla entera. La `EXPLICACION.md` lo decía, pero
probablemente no la leyó, o leída no le alcanzó. Se destrabó con una tabla
antes/después con **lo que él mismo hizo** (la prioridad: 4 lugares contra 1), y lo
explicó bien con sus palabras. **Lección: decirle el para qué en el chat, con un
antes/después concreto, y que lo repita, ANTES del primer paso.**

**2. Olvidos de guardar el archivo** (`Ctrl + S`) y "listo" sin verificar: el import de
`filtrarNoHecha` tardó tres mensajes en irse.

**3. Espacios al concatenar con `+`** (`eliminaroeditar`, `[ ]Prioridad`): el mismo error
del `archivoClases` de la Clase 8.

**4. La línea equivocada**: copió `"No hay tareas para mostrar"` porque Claude le dio un
número de línea que se había corrido al agregar la función arriba. **Error de Claude**:
dar el contenido a buscar (`Ctrl + F`), no el número, cuando el archivo está cambiando.

## Lo que salió bien

- Repregunta de parámetros: bien ("nombre vale lo que le pases").
- El template de `textoPrioridad` lo escribió solo, sin trabarse (en la Clase 9 el
  anidado lo había frenado).
- Pregunta de cierre 2 ("los tests me avisaban"): bien, y es el contraste con la Clase 8.
- El cambio de a una función por vez en el 10.B, con tests entre cada una, fluyó.
